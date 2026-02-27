export type Category = 'food' | 'transport' | 'sightseeing';

export type Activity = {
    id: string;
    name: string;
    cost: number;
    category: Category;
    startTime: Date;
};

export type Trip = {
    id: string;
    destination: string;
    startDate: Date;
    activities: Activity[];
}