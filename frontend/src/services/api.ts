import axios from 'axios';
import { ProcessedTask } from '../types/task.types';

export async function fetchTasks(): Promise<ProcessedTask[]> {
  const response = await axios.get<{ tasks: ProcessedTask[] }>('/api/tasks');
  return response.data.tasks;
}
