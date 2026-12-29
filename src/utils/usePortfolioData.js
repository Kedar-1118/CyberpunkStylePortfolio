import { useState, useEffect } from 'react';
import portfolioData from '../data/portfolio.json';

export function usePortfolioData() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        try {
            setData(portfolioData);
            setLoading(false);
        } catch (err) {
            setError(err);
            setLoading(false);
        }
    }, []);

    return { data, loading, error };
}

// Helper hooks for specific sections
export function useProfile() {
    const { data, loading, error } = usePortfolioData();
    return { profile: data?.profile, loading, error };
}

export function useSkills() {
    const { data, loading, error } = usePortfolioData();
    return { skills: data?.skills || [], loading, error };
}

export function useProjects() {
    const { data, loading, error } = usePortfolioData();
    return { projects: data?.projects || [], loading, error };
}

export function useExperience() {
    const { data, loading, error } = usePortfolioData();
    return { experience: data?.experience || [], loading, error };
}

export function useAchievements() {
    const { data, loading, error } = usePortfolioData();
    return { achievements: data?.achievements || [], loading, error };
}

export function useEducation() {
    const { data, loading, error } = usePortfolioData();
    return { education: data?.education || [], loading, error };
}

export function useContact() {
    const { data, loading, error } = usePortfolioData();
    return { contact: data?.contact, loading, error };
}

export default usePortfolioData;
