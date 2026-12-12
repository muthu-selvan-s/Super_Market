
import logger from "./logger.js";

let ioInstance = null;

// Store Socket.IO instance
export const setActivitySocket = (io) => {
    ioInstance = io;
};

// Create and broadcast activity
const activityLogger = (activity) => {

    const activityData = {
        ...activity,
        createdAt: new Date()
    };

    // Save activity in Winston audit log
    logger.info("WORKSPACE ACTIVITY", activityData);

    // Broadcast to authenticated workspace users
    if (ioInstance) {
        ioInstance.to("workspace").emit(
            "activity:new",
            activityData
        );
    }
};

export default activityLogger;
