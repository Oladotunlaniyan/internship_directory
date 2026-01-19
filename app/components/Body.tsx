import { MapPin, DollarSign, Building, Phone } from 'lucide-react';
import { useState } from 'react';
import { useInternData } from '~/hooks/useInternData';
import InternshipHeader from '~/components/header';
import { InternshipModal } from './modal';
import type { ProcessedFormData } from '~/lib/types';

const InternshipCard = ({ internship }: { internship: ProcessedFormData }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  console.log(internship.compensationAmount)

  return (
    <>
      <div 
        className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer"
        onClick={() => setIsModalOpen(true)}
      >
        <div className="h-1 bg-gradient-to-r from-blue-500 to-purple-500"></div>
        
        <div className="p-6">
          <div className="mb-3">
            <div className="flex items-center text-gray-900 mb-2">
              <Building className="h-5 w-5 mr-2 flex-shrink-0 text-blue-600" />
              <h3 className="font-bold text-lg">{internship.companyName}</h3>
            </div>
          </div>

          <div className="flex items-start text-sm text-gray-600">
            <MapPin className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
            <div>
              <div>{internship.location}</div>
            </div>
          </div>
          
          <div className="flex items-start text-sm text-gray-600">
            <Phone className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
            <div>
              <div>{internship.phoneNumber}</div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-100">
            {internship.hasCompensation && internship.compensationAmount ? (
              <span className="inline-flex items-center px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                <DollarSign className="h-3 w-3 mr-1" />
                Paid Position
              </span>
            ) : (
              <span className="inline-flex items-center px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                Unpaid
              </span>
            )}
          </div>
        </div>
      </div>

      {isModalOpen && (
        <InternshipModal 
          internship={internship} 
          onClose={() => setIsModalOpen(false)} 
        />
      )}
    </>
  );
};

const LoadingGrid = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="h-1 bg-gray-200"></div>
          <div className="p-6">
            <div className="animate-pulse">
              <div className="h-6 bg-gray-200 rounded mb-3"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-5"></div>
              <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3 mb-5"></div>
              <div className="h-9 bg-gray-200 rounded w-1/3"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const EmptyState = () => {
  return (
    <div className="text-center py-16">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
        <Building className="h-8 w-8 text-gray-400" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">No internships found</h3>
      <p className="text-gray-600">Try adjusting your search criteria</p>
    </div>
  );
};

const ErrorState = ({ error, onRetry }: { error: string; onRetry: () => void }) => {
  return (
    <div className="text-center py-16">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-red-50 rounded-full mb-4">
        <div className="text-red-500 text-2xl font-bold">!</div>
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">Something went wrong</h3>
      <p className="text-gray-600 mb-6">{error}</p>
      <button
        onClick={onRetry}
        className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
      >
        Try Again
      </button>
    </div>
  );
};

const InternshipPage = () => {
  const { interns, isLoading, error, searchQuery, handleSearch, refreshData } = useInternData();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <InternshipHeader
          searchQuery={searchQuery}
          onSearch={handleSearch}
          onRefresh={refreshData}
          totalInternships={interns.length}
        />
        
        <div className="mt-8">
          {isLoading ? (
            <LoadingGrid />
          ) : error ? (
            <ErrorState error={error} onRetry={refreshData} />
          ) : interns.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {interns.map((internship) => (
                <InternshipCard key={internship.id} internship={internship} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InternshipPage;