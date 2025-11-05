import { useInternData } from "~/hooks/useInternData";
import Body from "~/components/Body";



const HomePage = () => {
  const { 
    interns, 
    isLoading, 
    error, 
    refreshData, 
    searchQuery, 
    handleSearch 
  } = useInternData();

  return (
    <div>
      <Body/>
    </div>
  );
};

export default HomePage;