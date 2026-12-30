import {
    FiCheckCircle,
    FiAlertCircle
} from "react-icons/fi";

import useDraftStatusStore from "../../Store/draftStatusStore.js"


function DraftSaveStatus() {

    const status = useDraftStatusStore(
        (state) => state.status
    );


    return (

        <div
            role="status"
            aria-live="polite"
            className="text-xs md:text-sm"
        >

            {status === "saved" && (

                <div className="
                    flex items-center
                    gap-2
                    text-success
                ">

                    <FiCheckCircle
                        size={17}
                        aria-hidden="true"
                        className="shrink-0"
                    />

                    <span>
                        Saved on this device
                    </span>

                </div>

            )}


            {status === "error" && (

                <div className="
                    flex items-center
                    gap-2
                    text-error
                ">

                    <FiAlertCircle
                        size={17}
                        aria-hidden="true"
                        className="shrink-0"
                    />

                    <span>
                        Unable to save changes
                    </span>

                </div>

            )}


            {status === "invalid" && (

                <div className="
                    flex items-center
                    gap-2
                    text-error
                ">

                    <FiAlertCircle
                        size={17}
                        aria-hidden="true"
                        className="shrink-0"
                    />

                    <span>
                        Saved draft could not be restored.
                        Autosave paused.
                    </span>

                </div>

            )}

        </div>

    );

}


export default DraftSaveStatus;