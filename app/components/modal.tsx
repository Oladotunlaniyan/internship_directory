import { MapPin, DollarSign, ExternalLink, Building, X, Phone } from 'lucide-react';
import type { ProcessedFormData } from '~/lib/types';

interface InternshipModalProps {
  internship: ProcessedFormData;
  onClose: () => void;
}

export const InternshipModal = ({ internship, onClose }: InternshipModalProps) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        
        {/* Header part with close button */}
        
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-start">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {internship.role}
            </h2>
            <div className="flex items-center text-gray-700">
              <Building className="h-5 w-5 mr-2 flex-shrink-0" />
              <span className="font-medium text-lg">{internship.companyName}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="ml-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-6 w-6 text-gray-500" />
          </button>
        </div>

        {/* Modal content */}
        <div className="p-6 space-y-6">
          {/* Location */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-start text-gray-700">
              <MapPin className="h-5 w-5 mr-3 mt-0.5 flex-shrink-0 text-blue-600" />
              <div>
                <div className="font-medium mb-1">Location</div>
                <div className="text-gray-600">{internship.companyAddress}</div>
                <div className="text-gray-500">{internship.location}</div>
              </div>
            </div>
          </div>

          {/* Compensation */}
          {internship.hasCompensation && internship.compensationAmount && (
            <div className="bg-green-50 rounded-lg p-4">
              <div className="flex items-start text-green-900">
                <DollarSign className="h-5 w-5 mr-3 mt-0.5 flex-shrink-0 text-green-600" />
                <div>
                  <div className="font-medium mb-1">Compensation</div>
                  <div className="text-2xl font-bold text-green-700">{internship.compensationAmount}</div>
                </div>
              </div>
            </div>
          )}

          {!internship.hasCompensation && (
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center text-gray-600">
                <DollarSign className="h-5 w-5 mr-3 flex-shrink-0" />
                <span className="font-medium">This is an unpaid internship</span>
              </div>
            </div>
          )}
          {internship.phoneNumber && (
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-start text-gray-700">
              <Phone className="h-5 w-5 mr-3 mt-0.5 flex-shrink-0 text-blue-600" />
              <div>
                <div className="font-medium mb-1">Student Contact</div>
                <div className="text-gray-600">{internship.phoneNumber}</div>
              </div>
            </div>
          </div>
          )}

          {/* Website link */}
          {internship.website && (
            <div className="pt-4 border-t border-gray-200">
              <a
                href={internship.website}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white text-base font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                <span>Visit Company Website</span>
                <ExternalLink className="h-4 w-4 ml-2" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
