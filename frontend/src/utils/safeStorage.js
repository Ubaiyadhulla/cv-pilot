import useDraftStatusStore from "../Store/draftStatusStore.js"


// Safe browser storage for resume drafts

export const safeStorage = {

    // Read saved resume

    getItem: (key) => {

        let value;

        try {

            value = localStorage.getItem(key);

        } catch (error) {

            console.warn(
                "Unable to access saved resume.",
                error.name
            );

            useDraftStatusStore.getState().markError();

            return null;

        }


        if (value === null) {
            return null;
        }


        try {

            JSON.parse(value);

            return value;

        } catch (error) {

            console.warn(
                "Invalid saved resume JSON.",
                error.name
            );

            useDraftStatusStore.getState().markInvalid();

            return null;

        }

    },


    // Save resume draft

    setItem: (key, value) => {

        const draftStatus =
            useDraftStatusStore.getState();


        // Protect an invalid draft from automatic overwrite

        if (draftStatus.status === "invalid") {
            return;
        }


        try {

            localStorage.setItem(key, value);

            draftStatus.markSaved();

        } catch (error) {

            console.warn(
                "Unable to save resume draft.",
                error.name
            );

            draftStatus.markError();

        }

    },


    // Remove saved resume

    removeItem: (key) => {

        try {

            localStorage.removeItem(key);

            useDraftStatusStore.getState().resetStatus();

        } catch (error) {

            console.warn(
                "Unable to remove saved resume.",
                error.name
            );

            useDraftStatusStore.getState().markError();

        }

    }

};