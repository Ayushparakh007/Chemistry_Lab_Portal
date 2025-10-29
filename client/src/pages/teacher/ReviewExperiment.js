import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import toast from 'react-hot-toast';
import { ArrowLeft, Save, User, Calendar, Thermometer, Gauge, Clock, Image, FlaskConical } from 'lucide-react';

const ReviewExperiment = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm();
  const [experiment, setExperiment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchExperiment();
  }, [id]);

  const fetchExperiment = async () => {
    try {
      const response = await axios.get(`/api/experiments/${id}`);
      setExperiment(response.data);
      
      // Pre-fill form if feedback exists
      if (response.data.feedback) {
        setValue('comments', response.data.feedback.comments);
        setValue('marks', response.data.feedback.marks);
      }
    } catch (error) {
      console.error('Error fetching experiment:', error);
      toast.error('Failed to load experiment');
      navigate('/teacher/experiments');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    setSubmitting(true);
    
    try {
      await axios.put(`/api/experiments/${id}/feedback`, {
        comments: data.comments,
        marks: parseFloat(data.marks)
      });

      toast.success('Feedback submitted successfully!');
      navigate('/teacher/experiments');
    } catch (error) {
      console.error('Error submitting feedback:', error);
      toast.error('Failed to submit feedback. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const updateStatus = async (status) => {
    try {
      await axios.put(`/api/experiments/${id}/status`, { status });
      setExperiment(prev => ({ ...prev, status }));
      toast.success(`Status updated to ${status}`);
    } catch (error) {
      console.error('Error updating status:', error);
      toast.error('Failed to update status');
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
          onClick={() => navigate('/teacher/experiments')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
        >
          <ArrowLeft className="h-5 w-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Review Experiment</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Experiment Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Experiment Details</h2>
            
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
                    <span>{new Date(experiment.submissionDate).toLocaleDateString()}</span>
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

        {/* Review Panel */}
        <div className="space-y-6">
          {/* Status Actions */}
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Status Actions</h2>
            
            <div className="space-y-2">
              <button
                onClick={() => updateStatus('reviewed')}
                disabled={experiment.status === 'reviewed' || experiment.status === 'graded'}
                className="w-full btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Mark as Reviewed
              </button>
              <button
                onClick={() => updateStatus('graded')}
                disabled={experiment.status === 'graded'}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Mark as Graded
              </button>
            </div>
          </div>

          {/* Feedback Form */}
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Provide Feedback</h2>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label htmlFor="comments" className="block text-sm font-medium text-gray-700 mb-1">
                  Comments *
                </label>
                <textarea
                  id="comments"
                  rows={4}
                  className="input-field"
                  placeholder="Provide detailed feedback on the experiment..."
                  {...register('comments', { required: 'Comments are required' })}
                />
                {errors.comments && (
                  <p className="mt-1 text-sm text-red-600">{errors.comments.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="marks" className="block text-sm font-medium text-gray-700 mb-1">
                  Marks (0-100) *
                </label>
                <input
                  type="number"
                  id="marks"
                  min="0"
                  max="100"
                  step="0.1"
                  className="input-field"
                  placeholder="Enter marks"
                  {...register('marks', { 
                    required: 'Marks are required',
                    min: { value: 0, message: 'Marks must be at least 0' },
                    max: { value: 100, message: 'Marks must be at most 100' }
                  })}
                />
                {errors.marks && (
                  <p className="mt-1 text-sm text-red-600">{errors.marks.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full btn-primary"
              >
                {submitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Submitting...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Submit Feedback
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Current Status */}
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Current Status</h2>
            <div className="flex items-center space-x-2">
              <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                experiment.status === 'submitted' ? 'bg-yellow-100 text-yellow-800' :
                experiment.status === 'reviewed' ? 'bg-blue-100 text-blue-800' :
                'bg-green-100 text-green-800'
              }`}>
                {experiment.status.charAt(0).toUpperCase() + experiment.status.slice(1)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewExperiment;
