import { Candidate } from '@/types/candidate';
import candidatesRaw from '../utils/mokData/candidates.json';
import candidatesLargeRaw from '../utils/mokData/candidates-large.json';

export const MOCK_DATA = {
    standard: candidatesRaw as Candidate[],
    large: candidatesLargeRaw as Candidate[],
};

export const getAllMockEntities = () => [...MOCK_DATA.standard, ...MOCK_DATA.large];

export const getInitialData = (isLarge: boolean = false): Candidate[] => {
    return isLarge ? MOCK_DATA.large : MOCK_DATA.standard;
};