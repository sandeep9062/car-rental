'use client';

import { useState } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { useAuth } from '@context/AuthContext';
import { createCar } from '@utils';
import { CarProps } from '@types';

interface AddCarModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCarAdded?: () => void;
}

const AddCarModal: React.FC<AddCarModalProps> = ({ isOpen, onClose, onCarAdded }) => {
  const [formData, setFormData] = useState<Omit<CarProps, 'id'>>({
    city_mpg: 0,
    class: '',
    combination_mpg: 0,
    cylinders: 0,
    displacement: 0,
    drive: '',
    fuel_type: '',
    highway_mpg: 0,
    make: '',
    model: '',
    price: 0,
    transmission: '',
    year: new Date().getFullYear(),
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { user } = useAuth();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name.includes('mpg') || name.includes('cylinders') || name === 'year' || name === 'displacement' || name === 'price'
        ? Number(value)
        : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await createCar(formData);
      onClose();
      onCarAdded?.();
      // Reset form
      setFormData({
        city_mpg: 0,
        class: '',
        combination_mpg: 0,
        cylinders: 0,
        displacement: 0,
        drive: '',
        fuel_type: '',
        highway_mpg: 0,
        make: '',
        model: '',
        price: 0,
        transmission: '',
        year: new Date().getFullYear(),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  if (!user) return null;

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex items-center justify-center min-h-full p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-out duration-300"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto transform rounded-2xl bg-white p-6 text-left shadow-xl transition-all flex flex-col gap-5">
                <button
                  type="button"
                  className="absolute z-10 p-2 rounded-full top-2 right-2 w-fit bg-primary-blue-100"
                  onClick={onClose}
                >
                  <span className="text-xl text-black">×</span>
                </button>

                <div className="flex flex-col flex-1 gap-4">
                  <h2 className="text-2xl font-bold text-center">
                    Add New Car
                  </h2>

                  {error && (
                    <div className="px-4 py-3 text-red-700 bg-red-100 border border-red-400 rounded">
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <label htmlFor="make" className="block text-sm font-medium text-gray-700">
                        Make *
                      </label>
                      <input
                        type="text"
                        id="make"
                        name="make"
                        value={formData.make}
                        onChange={handleInputChange}
                        required
                        className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-blue focus:border-primary-blue"
                      />
                    </div>

                    <div>
                      <label htmlFor="model" className="block text-sm font-medium text-gray-700">
                        Model *
                      </label>
                      <input
                        type="text"
                        id="model"
                        name="model"
                        value={formData.model}
                        onChange={handleInputChange}
                        required
                        className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-blue focus:border-primary-blue"
                      />
                    </div>

                    <div>
                      <label htmlFor="price" className="block text-sm font-medium text-gray-700">
                        Price (₹) *
                      </label>
                      <input
                        type="number"
                        id="price"
                        name="price"
                        value={formData.price}
                        onChange={handleInputChange}
                        required
                        min="0"
                        className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-blue focus:border-primary-blue"
                      />
                    </div>

                    <div>
                      <label htmlFor="year" className="block text-sm font-medium text-gray-700">
                        Year *
                      </label>
                      <input
                        type="number"
                        id="year"
                        name="year"
                        value={formData.year}
                        onChange={handleInputChange}
                        required
                        min="1900"
                        max={new Date().getFullYear() + 1}
                        className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-blue focus:border-primary-blue"
                      />
                    </div>

                    <div>
                      <label htmlFor="class" className="block text-sm font-medium text-gray-700">
                        Class *
                      </label>
                      <select
                        id="class"
                        name="class"
                        value={formData.class}
                        onChange={handleInputChange}
                        required
                        className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-blue focus:border-primary-blue"
                      >
                        <option value="">Select class</option>
                        <option value="sedan">Sedan</option>
                        <option value="suv">SUV</option>
                        <option value="truck">Truck</option>
                        <option value="hatchback">Hatchback</option>
                        <option value="coupe">Coupe</option>
                        <option value="convertible">Convertible</option>
                        <option value="wagon">Wagon</option>
                        <option value="van">Van</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="transmission" className="block text-sm font-medium text-gray-700">
                        Transmission *
                      </label>
                      <select
                        id="transmission"
                        name="transmission"
                        value={formData.transmission}
                        onChange={handleInputChange}
                        required
                        className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-blue focus:border-primary-blue"
                      >
                        <option value="">Select transmission</option>
                        <option value="a">Automatic</option>
                        <option value="m">Manual</option>
                        <option value="cvt">CVT</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="drive" className="block text-sm font-medium text-gray-700">
                        Drive *
                      </label>
                      <select
                        id="drive"
                        name="drive"
                        value={formData.drive}
                        onChange={handleInputChange}
                        required
                        className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-blue focus:border-primary-blue"
                      >
                        <option value="">Select drive</option>
                        <option value="fwd">FWD</option>
                        <option value="rwd">RWD</option>
                        <option value="awd">AWD</option>
                        <option value="4wd">4WD</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="fuel_type" className="block text-sm font-medium text-gray-700">
                        Fuel Type *
                      </label>
                      <select
                        id="fuel_type"
                        name="fuel_type"
                        value={formData.fuel_type}
                        onChange={handleInputChange}
                        required
                        className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-blue focus:border-primary-blue"
                      >
                        <option value="">Select fuel type</option>
                        <option value="gas">Gas</option>
                        <option value="diesel">Diesel</option>
                        <option value="electric">Electric</option>
                        <option value="hybrid">Hybrid</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="cylinders" className="block text-sm font-medium text-gray-700">
                        Cylinders *
                      </label>
                      <input
                        type="number"
                        id="cylinders"
                        name="cylinders"
                        value={formData.cylinders}
                        onChange={handleInputChange}
                        required
                        min="0"
                        className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-blue focus:border-primary-blue"
                      />
                    </div>

                    <div>
                      <label htmlFor="displacement" className="block text-sm font-medium text-gray-700">
                        Displacement (L) *
                      </label>
                      <input
                        type="number"
                        id="displacement"
                        name="displacement"
                        value={formData.displacement}
                        onChange={handleInputChange}
                        required
                        step="0.1"
                        min="0"
                        className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-blue focus:border-primary-blue"
                      />
                    </div>

                    <div>
                      <label htmlFor="city_mpg" className="block text-sm font-medium text-gray-700">
                        City MPG *
                      </label>
                      <input
                        type="number"
                        id="city_mpg"
                        name="city_mpg"
                        value={formData.city_mpg}
                        onChange={handleInputChange}
                        required
                        min="0"
                        className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-blue focus:border-primary-blue"
                      />
                    </div>

                    <div>
                      <label htmlFor="highway_mpg" className="block text-sm font-medium text-gray-700">
                        Highway MPG *
                      </label>
                      <input
                        type="number"
                        id="highway_mpg"
                        name="highway_mpg"
                        value={formData.highway_mpg}
                        onChange={handleInputChange}
                        required
                        min="0"
                        className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-blue focus:border-primary-blue"
                      />
                    </div>

                    <div>
                      <label htmlFor="combination_mpg" className="block text-sm font-medium text-gray-700">
                        Combination MPG *
                      </label>
                      <input
                        type="number"
                        id="combination_mpg"
                        name="combination_mpg"
                        value={formData.combination_mpg}
                        onChange={handleInputChange}
                        required
                        min="0"
                        className="block w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-blue focus:border-primary-blue"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <button
                        type="submit"
                        disabled={isLoading}
                        className="flex justify-center w-full px-4 py-2 text-sm font-medium text-white border border-transparent rounded-md shadow-sm bg-primary-blue hover:bg-primary-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-blue disabled:opacity-50"
                      >
                        {isLoading ? 'Adding Car...' : 'Add Car'}
                      </button>
                    </div>
                  </form>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default AddCarModal;
