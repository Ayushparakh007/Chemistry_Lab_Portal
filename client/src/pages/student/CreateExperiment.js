import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Upload, X, Plus, Save } from 'lucide-react';

const CreateExperiment = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm();
  const [images, setImages] = useState([]);
  const [chemicalStructures, setChemicalStructures] = useState([]);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    
    try {
      const formData = new FormData();
      formData.append('title', data.title);
      formData.append('observations', data.observations);
      formData.append('conditions', JSON.stringify({
        temperature: data.temperature || '',
        pressure: data.pressure || '',
        time: data.time || '',
        other: data.otherConditions || ''
      }));
      formData.append('chemicalStructures', JSON.stringify(chemicalStructures));
      
      // Append images
      images.forEach((image, index) => {
        formData.append('images', image.file);
      });

      const response = await axios.post('/api/experiments', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      toast.success('Experiment created successfully!');
      navigate('/student/experiments');
    } catch (error) {
      console.error('Error creating experiment:', error);
      toast.error('Failed to create experiment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      name: file.name
    }));
    setImages(prev => [...prev, ...newImages]);
  };

  const removeImage = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const addChemicalStructure = () => {
    setChemicalStructures(prev => [...prev, { name: '', structure: '', description: '' }]);
  };

  const updateChemicalStructure = (index, field, value) => {
    setChemicalStructures(prev => prev.map((structure, i) => 
      i === index ? { ...structure, [field]: value } : structure
    ));
  };

  const removeChemicalStructure = (index) => {
    setChemicalStructures(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Create New Experiment</h1>
        <button
          onClick={() => navigate('/student/experiments')}
          className="text-gray-600 hover:text-gray-800"
        >
          Cancel
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h2>
          
          <div className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                Experiment Title *
              </label>
              <input
                type="text"
                id="title"
                className="input-field"
                placeholder="Enter experiment title"
                {...register('title', { required: 'Title is required' })}
              />
              {errors.title && (
                <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="observations" className="block text-sm font-medium text-gray-700 mb-1">
                Observations *
              </label>
              <textarea
                id="observations"
                rows={4}
                className="input-field"
                placeholder="Describe your observations and results"
                {...register('observations', { required: 'Observations are required' })}
              />
              {errors.observations && (
                <p className="mt-1 text-sm text-red-600">{errors.observations.message}</p>
              )}
            </div>
          </div>
        </div>

        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Experimental Conditions</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="temperature" className="block text-sm font-medium text-gray-700 mb-1">
                Temperature
              </label>
              <input
                type="text"
                id="temperature"
                className="input-field"
                placeholder="e.g., 25°C, Room temperature"
                {...register('temperature')}
              />
            </div>

            <div>
              <label htmlFor="pressure" className="block text-sm font-medium text-gray-700 mb-1">
                Pressure
              </label>
              <input
                type="text"
                id="pressure"
                className="input-field"
                placeholder="e.g., 1 atm, 760 mmHg"
                {...register('pressure')}
              />
            </div>

            <div>
              <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-1">
                Duration
              </label>
              <input
                type="text"
                id="time"
                className="input-field"
                placeholder="e.g., 30 minutes, 2 hours"
                {...register('time')}
              />
            </div>

            <div>
              <label htmlFor="otherConditions" className="block text-sm font-medium text-gray-700 mb-1">
                Other Conditions
              </label>
              <input
                type="text"
                id="otherConditions"
                className="input-field"
                placeholder="Any other relevant conditions"
                {...register('otherConditions')}
              />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Images</h2>
          
          <div className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-sm text-gray-600 mb-2">Upload experiment images</p>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="image-upload"
              />
              <label
                htmlFor="image-upload"
                className="btn-primary cursor-pointer"
              >
                Choose Images
              </label>
            </div>

            {images.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {images.map((image, index) => (
                  <div key={index} className="relative">
                    <img
                      src={image.preview}
                      alt={image.name}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                    >
                      <X className="h-4 w-4" />
                    </button>
                    <p className="text-xs text-gray-600 mt-1 truncate">{image.name}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Chemical Structures</h2>
            <button
              type="button"
              onClick={addChemicalStructure}
              className="btn-primary"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Structure
            </button>
          </div>

          {chemicalStructures.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>No chemical structures added yet.</p>
              <p className="text-sm">Click "Add Structure" to include molecular structures.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {chemicalStructures.map((structure, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium text-gray-900">Structure {index + 1}</h3>
                    <button
                      type="button"
                      onClick={() => removeChemicalStructure(index)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Name
                      </label>
                      <input
                        type="text"
                        className="input-field"
                        placeholder="e.g., Benzene, Ethanol"
                        value={structure.name}
                        onChange={(e) => updateChemicalStructure(index, 'name', e.target.value)}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        SMILES Notation
                      </label>
                      <input
                        type="text"
                        className="input-field"
                        placeholder="e.g., c1ccccc1, CCO"
                        value={structure.structure}
                        onChange={(e) => updateChemicalStructure(index, 'structure', e.target.value)}
                      />
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      className="input-field"
                      placeholder="Describe the structure and its role in the experiment"
                      value={structure.description}
                      onChange={(e) => updateChemicalStructure(index, 'description', e.target.value)}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate('/student/experiments')}
            className="btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="btn-primary"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Creating...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Create Experiment
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateExperiment;
