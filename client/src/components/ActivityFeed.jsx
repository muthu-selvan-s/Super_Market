
import { useEffect, useState } from "react";
import socket from "../socket/socket";

function ActivityFeed() {

    const [activities, setActivities] = useState([]);

    useEffect(() => {

        // Listen for new workspace activities
        const handleActivity = (activity) => {
            setActivities((previous) => [
                activity,
                ...previous
            ]);
        };

        socket.on("activity:new", handleActivity);

        return () => {
            socket.off("activity:new", handleActivity);
        };

    }, []);

    return (
        <div className="bg-white rounded-xl shadow-md p-6">

            <h2 className="text-xl font-bold text-gray-800 mb-5">
                📢 Live Workspace Activity
            </h2>

            {activities.length === 0 ? (
                <p className="text-gray-500 text-center py-6">
                    Waiting for new activities...
                </p>
            ) : (
                <div className="space-y-4">

                    {activities.map((activity, index) => (
                        <div
                            key={activity.createdAt || index}
                            className="border-l-4 border-green-500 bg-gray-50 p-4 rounded-lg"
                        >

                            <p className="font-semibold text-gray-800">
                                {activity.message}
                            </p>

                            <p className="text-sm text-gray-500 mt-1">
                                Action: {activity.action}
                            </p>

                            <p className="text-xs text-gray-400 mt-2">
                                Role: {activity.role}
                            </p>

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default ActivityFeed;
