import { useState, useEffect, useCallback } from 'react';
import type { ProcessedFormData } from '~/lib/types';
import { fetchFormData } from '~/services/internshipDataApi';

export const useInternData = () => {
    const [allInterns, setAllInterns] = useState<ProcessedFormData[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState("");
    

    const fetchData = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const processedInterns = await fetchFormData();
            setAllInterns(processedInterns);
        } catch (err) {
            console.error("Error fetching intern data:", err);
            setError(err instanceof Error ? err.message : "An unknown error occurred");
        } finally {
            setIsLoading(false);
        }
    }, []);

    const handleSearch = useCallback((query: string) => {
        setSearchQuery(query);
    }, []);

    // Filter interns based on search query
    const filteredInterns = searchQuery.trim() 
        ? allInterns.filter(intern => 
            intern.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            intern.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
            intern.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
            intern.otherRoles.toLowerCase().includes(searchQuery.toLowerCase()) ||
            intern.website.toLowerCase().includes(searchQuery.toLowerCase())
          )
        : allInterns;
   
    useEffect(() => {
        fetchData();
    }, [fetchData]);

    return {
        interns: filteredInterns,
        isLoading,
        error,
        searchQuery,
        handleSearch,
        refreshData: fetchData
    };
};