import { useState, useEffect, useCallback } from 'react';
import type { ProcessedFormData } from '~/lib/types';
import { fetchFormData } from '~/services/internshipDataApi';

export const useInternData = () => {
    const [interns, setInterns] = useState<ProcessedFormData[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState("");
    

    const fetchData = useCallback(async () => {
        setIsLoading(true);
        setError(null);
    
        try {
            const processedInterns = await fetchFormData();
            setInterns(processedInterns);
        } catch (err) {
            console.error("Error fetching intern data:", err);
            setError(err instanceof Error ? err.message : "An unknown error occurred");
        } finally {
            setIsLoading(false);
        }
    }, []);

    const handleSearch = useCallback((query: string) => {
        setSearchQuery(query);

        if(!query.trim()){
            setInterns(interns);
            return;
        }

        const filtered = interns.filter(intern => 
        intern.companyName.toLowerCase().includes(query.toLowerCase()) ||
        intern.role.toLowerCase().includes(query.toLowerCase()) ||
        intern.location.toLowerCase().includes(query.toLowerCase()) ||
        intern.otherRoles.toLowerCase().includes(query.toLowerCase()) ||
        intern.website.toLowerCase().includes(query.toLowerCase())
    );
        setInterns(filtered);
    },[interns]);
   
    useEffect(() => {
        fetchData();
    }, [fetchData]);

    return {
        interns,
        isLoading,
        error,
        refreshData: fetchData
    };
};