import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { Search, Filter, Eye, Clock, CheckCircle, AlertCircle, User } from 'lucide-react';

const TeacherExperiments = () => {
  const [experiments, setExperiments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const status = searchParams.get('status');
    if (status) {
      setStatusFilter(status);
    }
    fetchExperiments();
  }, [searchParams]);

  const fetchExperiments = async () => {
    try {
      const response = await axios.get('/api/experiments');
      setExperiments(response.data);
    } catch (error) {
      console.error('Error fetching experiments:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'submitted':
        return <Clock className="h-5 w-5 text-yellow-500" />;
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

  const filteredExperiments = experiments.filter(experiment => {
    const matchesSearch = experiment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         experiment.observations.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         experiment.student.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || experiment.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">All Experiments</h1>
      </div>

      {/* Search and Filter */}
      <div className="card p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search experiments, students..."
                className="input-field pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input-field"
            >
              <option value="all">All Status</option>
              <option value="submitted">Pending Review</option>
              <option value="reviewed">Reviewed</option>
              <option value="graded">Graded</option>
            </select>
          </div>
        </div>
      </div>

      {/* Experiments List */}
      {filteredExperiments.length === 0 ? (
        <div className="card p-12 text-center">
          <div className="text-gray-400 mb-4">
            <AlertCircle className="h-16 w-16 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {searchTerm || statusFilter !== 'all' ? 'No experiments found' : 'No experiments submitted yet'}
          </h3>
          <p className="text-gray-600">
            {searchTerm || statusFilter !== 'all' 
              ? 'Try adjusting your search or filter criteria.'
              : 'Students haven\'t submitted any experiments yet.'
            }
          </p>
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredExperiments.map((experiment) => (
            <div key={experiment._id} className="card p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    {getStatusIcon(experiment.status)}
                    <h3 className="text-lg font-semibold text-gray-900">{experiment.title}</h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(experiment.status)}`}>
                      {experiment.status.charAt(0).toUpperCase() + experiment.status.slice(1)}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2 mb-3">
                    <User className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-600">
                      {experiment.student.name} ({experiment.student.studentId})
                    </span>
                    <span className="text-gray-400">•</span>
                    <span className="text-sm text-gray-600">
                      {experiment.student.department}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-3 line-clamp-2">
                    {experiment.observations}
                  </p>
                  
                  <div className="flex items-center space-x-6 text-sm text-gray-500">
                    <span>Submitted: {new Date(experiment.submissionDate).toLocaleDateString()}</span>
                    {experiment.images && experiment.images.length > 0 && (
                      <span>{experiment.images.length} image(s)</span>
                    )}
                    {experiment.chemicalStructures && experiment.chemicalStructures.length > 0 && (
                      <span>{experiment.chemicalStructures.length} structure(s)</span>
                    )}
                  </div>

                  {experiment.feedback && (
                    <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                      <h4 className="font-medium text-gray-900 mb-2">Your Feedback</h4>
                      <p className="text-gray-700 mb-2">{experiment.feedback.comments}</p>
                      {experiment.feedback.marks && (
                        <div className="flex items-center space-x-2">
                          <span className="font-medium text-gray-900">Marks:</span>
                          <span className="text-lg font-bold text-primary-600">
                            {experiment.feedback.marks}/100
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
                
                <div className="ml-6">
                  <Link
                    to={`/teacher/experiments/${experiment._id}`}
                    className="inline-flex items-center px-3 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200"
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    {experiment.status === 'submitted' ? 'Review' : 'View Details'}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TeacherExperiments;
