import { Trip, Activity } from '../models';

export const calculateTotalCost = (trip: Trip): number => {
    return trip.activities.reduce(
        (total, activity) => total + activity.cost,
        0
    );
};

export const getHighCostActivities = (
    trip: Trip,
    threshold: number
): Activity[] => {
    return trip.activities.filter(
        (activity) => activity.cost > threshold
    );
};