import { Candidate } from '@/types/candidate';
import {getAllMockEntities, getInitialData} from './mockData';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const CandidateService = {
    async getAll(isLarge: boolean): Promise<Candidate[]> {
        await delay(800);

        if (Math.random() < 0.05) {
            throw new Error('Internal Server Error');
        }

        return getInitialData(isLarge);
    },

    async getById(id: string): Promise<Candidate | undefined> {
        await delay(400);
        return getAllMockEntities().find((c) => c.id === id);
    },

    async updateStatus(id: string, status: string): Promise<{ success: boolean }> {
        await delay(600);
        console.log(`[API Mock]: Status updated for ${id} to ${status}`);
        return { success: true };
    }
};