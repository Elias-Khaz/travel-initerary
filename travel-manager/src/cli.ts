import inquirer from 'inquirer';
import { createTrip, addActivity, sortActivities} from './services/itineraryService';
import { calculateTotalCost } from "./services/budgetService"; 
import { getDestinationInfo } from "./services/destinationService"; 
import { Trip } from "./models"; 

let currentTrip: Trip | null = null;

const mainMenu = async (): Promise<void> => {
    const answer = await inquirer.prompt([
        {
            type: 'list',
            name: 'action',
            message: 'What would you like to do?',
            choices: [
                'Create Trip',
                'Add Activity',
                'View Activities',
                'View Budget',
                'Get Destination Info',
                'Exit'
            ]
        }
    ]);

    console.log(answer);

    switch (answer.action) {
        case 'Create Trip':
            await handleCreateTrip();
            break;
        case 'Add Activity':
            await handleAddActivity();
            break;
        case 'View Activities':
            await handleViewActivities();
            break;
        case 'View Budget':
            await handleViewBudget();
            break;
        case 'Get Destination Info':
            await handleDestinationInfo();
            break;
        case 'Exit':
            process.exit();
    }

    await mainMenu();
}



const handleCreateTrip = async (): Promise<void> => {
    const answers = await inquirer.prompt([
        { type: 'input', name: 'destination', message: 'Destination:' },
        { type: 'input', name: 'startDate', message: 'Start Date (YYYY-MM-DD):' }
    ]);

    currentTrip = createTrip(
        answers.destination,
        new Date(answers.startDate)
    );

    console.log('Trip created successfully!');
};

const handleAddActivity = async (): Promise<void> => {
    if (!currentTrip) {
        console.log('Create a trip first!');
        return;
    }

    const answers = await inquirer.prompt([
        { type: 'input', name: 'name', message: 'Activity name:' },
        { type: 'number', name: 'cost', message: 'Cost:' },
        {
          type: 'list',
          name: 'category',
          message: 'Category',
          choices: ['food', 'transport', 'sightseeing']
        },
        { type: 'input', name: 'startTime', message: 'Start Time (YYYY-MM-DD HH:MM)' }
    ]);

    addActivity(
        currentTrip,
        answers.name,
        answers.cost,
        answers.category,
        new Date(answers.startTime)
    );

    console.log('Activity added!')
};

const handleViewActivities = (): void => {
    if (!currentTrip) return;

    const activities = sortActivities(currentTrip);

    activities.forEach((activity) => {
        console.log(
            `${activity.name} | ${activity.category} | ${activity.cost} | ${activity.startTime}`
        );
    });
};

const handleViewBudget = (): void => {
    if (!currentTrip) return;

    const total = calculateTotalCost(currentTrip);
    console.log(`Total Cost: ${total}`);
};

const handleDestinationInfo = async (): Promise<void> => {
    if (!currentTrip) return;

    try {
        const info = await getDestinationInfo(currentTrip.destination);
        console.log(`Currency: ${info.currency}`);
        console.log(`Flag: ${info.flag}`);
    } catch (error) {
        console.log('Could not fetch country info');
    }
};

mainMenu();