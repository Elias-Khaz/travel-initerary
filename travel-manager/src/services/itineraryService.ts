import { Trip, Activity, Category } from '../models';
import { v4 as uuidv4 } from 'uuid';

export const createTrip = (
    destination: string,
    startDate: Date
): Trip => {
    return {
        id: uuidv4(),
        destination,
        startDate,
        activities: []
    };
};

export const addActivity = (
    trip: Trip,
    name: string,
    cost: number,
    category: Category,
    startTime: Date
): void => {
    const newActivity: Activity = {
        id: uuidv4(),
        name,
        cost,
        category,
        startTime
    };

    trip.activities.push(newActivity);
};

export const getActivitiesForDay = (
    trip: Trip,
    date: Date
): Activity[] => {
    return trip.activities.filter(
        (activity) => 
            activity.startTime.toDateString() === date.toDateString()
    );
};

export const sortActivities = (trip: Trip): Activity[] => {
    return [...trip.activities].sort(
        (a, b) => a.startTime.getTime() - b.startTime.getTime()
    );
};