'use client'
import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import { FiDollarSign, FiUser, FiMail, FiBriefcase, FiTrendingUp } from 'react-icons/fi';
import { ChangeEvent, FormEvent } from 'react';
import confetti from 'canvas-confetti';
import { ToastContainer,toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import authAxios from './requestHandler';

type SalaryFormData = {
  full_name: string;
  email: string;
  job_title: string;
  salary: number | string;
  currency: string;
  year_of_experience: number | string;
  location?: string;
};

export default function Home() {
  const [baseSalary, setBaseSalary] = useState(50000);
  const [commissionRate, setCommissionRate] = useState(10);
  const [salesAmount, setSalesAmount] = useState(100000);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  
  const [formData, setFormData] = useState<SalaryFormData>({
    full_name: '',
    email: '',
    job_title: '',
    salary: '',
    currency: 'EUROS',
    year_of_experience: 500,
    location: ''
  });

  // Calculate earnings
  const commission = (salesAmount * commissionRate) / 100;
  const totalEarnings = baseSalary + commission;

  // Confetti effect
  const fireConfetti = useCallback(() => {
    confetti({
      particleCount: 120,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 },
    });
  }, []);

  useEffect(() => {
    if (submitSuccess) {
      const timer = setTimeout(() => setSubmitSuccess(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [submitSuccess]);

  const handleInputChange = (ev: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = ev.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: (name === 'salary' || name === 'year_of_experience') 
        ? value === '' ? '' : Number(value)
        : value
    }));
  };
  
  const handleSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    setIsSubmitting(true);

    try {
      const submissionData = {
        full_name: formData.full_name,
        email: formData.email,
        job_title: formData.job_title,
        salary: Number(formData.salary),
        currency: formData.currency,
        year_of_experience:500,
        ...(formData.location && { location: formData.location })
      };

      const response = await authAxios.post('/api/salary', submissionData);
      //console.log('Submission successful:', response.data);
      
      setSubmitSuccess(true);
      setIsModalOpen(false);

      fireConfetti();
      toast.success("Thanks, your salary detail has been saved");
      
      // Reset form
      setFormData({
        full_name: '',
        email: '',
        job_title: '',
        salary: '',
        currency: 'EURO',
        year_of_experience: '',
        location: ''
      });
    } catch (error) {
      //console.error('Submission failed:', error);
      alert('Failed to submit salary data. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <ToastContainer/>
      <Navbar />
      
      <main className="pt-16 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight lg:text-6xl">
              Maximize Your <span className="text-indigo-600">Earnings</span>
            </h1>
            <p className="mt-5 max-w-xl mx-auto text-xl text-gray-500">
              Calculate your potential salary and commission earnings with our interactive calculator
            </p>
          </div>

          {/* Calculator Card */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="md:flex">
              {/* Input Section */}
              <div className="p-8 md:p-10 md:w-1/2 bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
                <h2 className="text-2xl font-bold mb-6">Commission Calculator</h2>
                
                <div className="space-y-6">
                  <div>
                    <label htmlFor="baseSalary" className="block text-sm font-medium mb-1">
                      Base Salary ($)
                    </label>
                    <input
                      type="range"
                      id="baseSalary"
                      min="30000"
                      max="150000"
                      step="1000"
                      value={baseSalary}
                      onChange={(e) => setBaseSalary(Number(e.target.value))}
                      className="w-full h-2 bg-indigo-300 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between mt-2">
                      <span>$30K</span>
                      <span className="font-bold">${baseSalary.toLocaleString()}</span>
                      <span>$150K</span>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="commissionRate" className="block text-sm font-medium mb-1">
                      Commission Rate (%)
                    </label>
                    <input
                      type="range"
                      id="commissionRate"
                      min="1"
                      max="30"
                      step="0.5"
                      value={commissionRate}
                      onChange={(e) => setCommissionRate(Number(e.target.value))}
                      className="w-full h-2 bg-indigo-300 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between mt-2">
                      <span>1%</span>
                      <span className="font-bold">{commissionRate}%</span>
                      <span>30%</span>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="salesAmount" className="block text-sm font-medium mb-1">
                      Sales Amount ($)
                    </label>
                    <input
                      type="range"
                      id="salesAmount"
                      min="0"
                      max="500000"
                      step="1000"
                      value={salesAmount}
                      onChange={(e) => setSalesAmount(Number(e.target.value))}
                      className="w-full h-2 bg-indigo-300 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between mt-2">
                      <span>$0</span>
                      <span className="font-bold">${salesAmount.toLocaleString()}</span>
                      <span>$500K</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Results Section */}
              <div className="p-8 md:p-10 md:w-1/2 bg-white">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">We Invite You To Upload Your Salary Detail</h2>
                <Image
                  src="/image/tal.jpg"
                  alt="Salary Illustration"
                  width={400}
                  height={300}
                  className="mx-auto"
                />
                
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-6 rounded-lg shadow-md transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg flex items-center justify-center gap-2"
                >
                  <span>Add Your Salary</span>
                </button>

                {/* Earnings Summary */}
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-semibold text-gray-800 mb-2">Estimated Earnings</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Base Salary:</span>
                      <span className="font-medium">${baseSalary.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Commission ({commissionRate}% of ${salesAmount.toLocaleString()}):</span>
                      <span className="font-medium">${commission.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between border-t border-gray-200 pt-2 mt-2">
                      <span className="font-semibold">Total Earnings:</span>
                      <span className="font-bold text-indigo-600">${totalEarnings.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Salary Submission Modal */}
          {isModalOpen && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-2xl font-bold text-gray-800">Salary Information</h3>
                    <button 
                      onClick={() => setIsModalOpen(false)}
                      className="text-gray-500 hover:text-gray-700"
                      disabled={isSubmitting}
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  
                  {submitSuccess ? (
                    <div className="text-center py-8">
                      <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
                        <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <h3 className="mt-3 text-lg font-medium text-gray-900">Success!</h3>
                      <p className="mt-2 text-sm text-gray-500">
                        Your salary information has been {formData.email ? 'updated' : 'submitted'} successfully.
                      </p>
                      <div className="mt-6">
                        <button
                          type="button"
                          className="inline-flex justify-center px-4 py-2 text-sm font-medium text-indigo-900 bg-indigo-100 border border-transparent rounded-md hover:bg-indigo-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500"
                          onClick={() => setIsModalOpen(false)}
                        >
                          Close
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="space-y-1">
                        <label className="flex items-center text-sm font-medium text-gray-700">
                          <FiUser className="mr-2" /> Full Name
                        </label>
                        <input
                          type="text"
                          name="full_name"
                          value={formData.full_name}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                          placeholder="John Doe"
                          disabled={isSubmitting}
                        />
                      </div>
                      
                      <div className="space-y-1">
                        <label className="flex items-center text-sm font-medium text-gray-700">
                          <FiMail className="mr-2" /> Email
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                          placeholder="john@example.com"
                          disabled={isSubmitting}
                        />
                      </div>
                      
                      <div className="space-y-1">
                        <label className="flex items-center text-sm font-medium text-gray-700">
                          <FiBriefcase className="mr-2" /> Job Title
                        </label>
                        <input
                          type="text"
                          name="job_title"
                          value={formData.job_title}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                          placeholder="Software Engineer"
                          disabled={isSubmitting}
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="flex items-center text-sm font-medium text-gray-700">
                            <FiDollarSign className="mr-2" /> Salary
                          </label>
                          <input
                            type="number"
                            name="salary"
                            value={formData.salary}
                            onChange={handleInputChange}
                            required
                            min="0"
                            step="0.01"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                            placeholder="75000.00"
                            disabled={isSubmitting}
                          />
                        
                        </div>
                        
                        
                        <div className="space-y-1">
                          <label className="text-sm font-medium text-gray-700">Currency</label>
                          <select
                            name="currency"
                            value={formData.currency}
                            onChange={handleInputChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                            disabled={isSubmitting}
                          >
                          
                            <option value="EURO">EUR</option>
                           
                          </select>
                        </div>
                      </div>
                      
                      <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700">Commission (Euros)</label>
                        <input
                          type="number"
                          name="year_of_experience"
                          value={500}
                          onChange={handleInputChange}
                          required
                          
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                          placeholder="500"
                          disabled={isSubmitting}
                        />
                      </div>
                      
                      <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700">Location (Optional)</label>
                        <input
                          type="text"
                          name="location"
                          value={formData.location || ''}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                          placeholder="City, Country"
                          disabled={isSubmitting}
                        />
                      </div>
                      
                      <div className="pt-4">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className={`w-full ${isSubmitting ? 'bg-indigo-400' : 'bg-indigo-600 hover:bg-indigo-700'} text-white font-medium py-3 px-6 rounded-lg shadow-md transition-all duration-300 flex items-center justify-center gap-2`}
                        >
                          {isSubmitting ? (
                            <>
                              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                              Processing...
                            </>
                          ) : (
                            <>
                              <FiTrendingUp className="text-lg" />
                              <span>{formData.email ? 'Update Salary Data' : 'Submit Salary Data'}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Features Section */}
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Real-time Calculations",
                description: "See your potential earnings update instantly as you adjust the sliders.",
                icon: (
                  <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )
              },
              {
                title: "Data Privacy",
                description: "Your information is securely stored and never shared without permission.",
                icon: (
                  <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                )
              },
              {
                title: "Market Insights",
                description: "Compare your earnings with industry standards (coming soon).",
                icon: (
                  <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                )
              }
            ].map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-center mb-4">
                  <div className="bg-indigo-100 p-2 rounded-lg mr-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{feature.title}</h3>
                </div>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}