import * as BackgroundTask from 'expo-background-task';
import * as TaskManager from 'expo-task-manager';
import { Platform } from 'react-native';

import { eventService } from '@/services/event-service';

const BACKGROUND_REFRESH_TASK = 'local-events-refresh-task';

if (!TaskManager.isTaskDefined(BACKGROUND_REFRESH_TASK)) {
    TaskManager.defineTask(BACKGROUND_REFRESH_TASK, async () => {
        try {
            await eventService.loadEvents(true);
            return BackgroundTask.BackgroundTaskResult.Success;
        } catch {
            return BackgroundTask.BackgroundTaskResult.Failed;
        }
    });
}

export async function registerBackgroundRefresh() {
    if (Platform.OS === 'web') {
        return false;
    }

    const isRegistered = await TaskManager.isTaskRegisteredAsync(BACKGROUND_REFRESH_TASK);
    if (isRegistered) {
        return true;
    }

    await BackgroundTask.registerTaskAsync(BACKGROUND_REFRESH_TASK, {
        minimumInterval: 30,
    });
    return true;
}
