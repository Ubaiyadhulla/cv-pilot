import { create } from "zustand";


// Manage resume draft saving status

const useDraftStatusStore = create((set) => ({

    status: "idle",


    // Successfully saved

    markSaved: () =>
        set({
            status: "saved"
        }),


    // Storage failure

    markError: () =>
        set({
            status: "error"
        }),


    // Invalid saved data

    markInvalid: () =>
        set({
            status: "invalid"
        }),


    // Reset status

    resetStatus: () =>
        set({
            status: "idle"
        })

}));


export default useDraftStatusStore;