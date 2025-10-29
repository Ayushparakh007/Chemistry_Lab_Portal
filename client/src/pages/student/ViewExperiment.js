import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { ArrowLeft, User, Calendar, Thermometer, Gauge, Clock, Image, FlaskConical, CheckCircle, Clock as ClockIcon, AlertCircle } from 'lucide-react';

const ViewExperiment = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [experiment, setExperiment] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchExperiment();
  }, [id]);

  const fetchExperiment = async () => {
    try {
      const response = await axios.get(`/api/experiments/${id}`);
      setExperiment(response.data);
    } catch (error) {
      console.error('Error fetching experiment:', error);
      toast.error('Failed to load experiment');
      navigate('/student/experiments');
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'submitted':
        return <ClockIcon className="h-5 w-5 text-yellow-500" />;
      case 'reviewed':
        return <CheckCircle className="h-5 w-5 text-blue-500" />;
      case 'graded':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'submitted':
        return 'bg-yellow-100 text-yellow-800';
      case 'reviewed':
        return 'bg-blue-100 text-blue-800';
      case 'graded':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!experiment) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Experiment not found</h2>
        <p className="text-gray-600">The experiment you're looking for doesn't exist.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate('/student/experiments')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
        >
          <ArrowLeft className="h-5 w-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Experiment Details</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Experiment Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Experiment Information</h2>
              <div className="flex items-center space-x-2">
                {getStatusIcon(experiment.status)}
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(experiment.status)}`}>
                  {experiment.status.charAt(0).toUpperCase() + experiment.status.slice(1)}
                </span>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{experiment.title}</h3>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <User className="h-4 w-4" />
                    <span>{experiment.student.name}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>Submitted: {new Date(experiment.submissionDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-2">Observations</h4>
                <p className="text-gray-700 whitespace-pre-wrap">{experiment.observations}</p>
              </div>
            </div>
          </div>

          {/* Conditions */}
          {experiment.conditions && Object.values(experiment.conditions).some(value => value) && (
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Experimental Conditions</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {experiment.conditions.temperature && (
                  <div className="flex items-center space-x-2">
                    <Thermometer className="h-5 w-5 text-gray-400" />
                    <span className="text-sm text-gray-600">Temperature:</span>
                    <span className="font-medium">{experiment.conditions.temperature}</span>
                  </div>
                )}
                
                {experiment.conditions.pressure && (
                  <div className="flex items-center space-x-2">
                    <Gauge className="h-5 w-5 text-gray-400" />
                    <span className="text-sm text-gray-600">Pressure:</span>
                    <span className="font-medium">{experiment.conditions.pressure}</span>
                  </div>
                )}
                
                {experiment.conditions.time && (
                  <div className="flex items-center space-x-2">
                    <Clock className="h-5 w-5 text-gray-400" />
                    <span className="text-sm text-gray-600">Duration:</span>
                    <span className="font-medium">{experiment.conditions.time}</span>
                  </div>
                )}
                
                {experiment.conditions.other && (
                  <div className="md:col-span-2">
                    <span className="text-sm text-gray-600">Other:</span>
                    <span className="font-medium ml-2">{experiment.conditions.other}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Images */}
          {experiment.images && experiment.images.length > 0 && (
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Images</h2>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {experiment.images.map((image, index) => (
                  <div key={index} className="relative">
                    <img
                      src={`http://localhost:5000/${image.path}`}
                      alt={image.originalName}
                      className="w-full h-48 object-cover rounded-lg border border-gray-200"
                    />
                    <p className="text-xs text-gray-600 mt-1 truncate">{image.originalName}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Chemical Structures */}
          {experiment.chemicalStructures && experiment.chemicalStructures.length > 0 && (
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Chemical Structures</h2>
              
              <div className="space-y-4">
                {experiment.chemicalStructures.map((structure, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <FlaskConical className="h-5 w-5 text-primary-600" />
                      <h3 className="font-medium text-gray-900">{structure.name}</h3>
                    </div>
                    {structure.structure && (
                      <div className="mb-2">
                        <span className="text-sm text-gray-600">SMILES:</span>
                        <code className="ml-2 px-2 py-1 bg-gray-100 rounded text-sm">
                          {structure.structure}
                        </code>
                      </div>
                    )}
                    {structure.description && (
                      <p className="text-gray-700 text-sm">{structure.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Status */}
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Status</h2>
            <div className="flex items-center space-x-2">
              {getStatusIcon(experiment.status)}
              <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(experiment.status)}`}>
                {experiment.status.charAt(0).toUpperCase() + experiment.status.slice(1)}
              </span>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              {experiment.status === 'submitted' && 'Your experiment has been submitted and is awaiting review.'}
              {experiment.status === 'reviewed' && 'Your experiment has been reviewed by your teacher.'}
              {experiment.status === 'graded' && 'Your experiment has been graded.'}
            </p>
          </div>

          {/* Teacher Feedback */}
          {experiment.feedback && (
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Teacher Feedback</h2>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Comments</h4>
                  <p className="text-gray-700 text-sm whitespace-pre-wrap">{experiment.feedback.comments}</p>
                </div>
                
                {experiment.feedback.marks && (
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-900">Marks:</span>
                    <span className="text-2xl font-bold text-primary-600">
                      {experiment.feedback.marks}/100
                    </span>
                  </div>
                )}
                
                {experiment.feedback.gradedBy && (
                  <div className="text-xs text-gray-500">
                    Graded by: {experiment.feedback.gradedBy.name}
                  </div>
                )}
                
                {experiment.feedback.gradedAt && (
                  <div className="text-xs text-gray-500">
                    Graded on: {new Date(experiment.feedback.gradedAt).toLocaleDateString()}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Experiment Summary */}
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Summary</h2>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Images:</span>
                <span className="font-medium">{experiment.images?.length || 0}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Chemical Structures:</span>
                <span className="font-medium">{experiment.chemicalStructures?.length || 0}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Submission Date:</span>
                <span className="font-medium">{new Date(experiment.submissionDate).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewExperiment;
