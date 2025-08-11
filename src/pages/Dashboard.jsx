import React, { useContext, useMemo, useState, useCallback, useEffect } from 'react';
import useFetch from '../hooks/useFetch';
import Table from '../components/Table';
import Pagination from '../components/Pagination';
import { AuthContext } from '../context/AuthContext';
import Spinner from '../components/Spinner';
import toast from 'react-hot-toast';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Button } from '../components/atoms/Button';
import { Input } from '../components/atoms/Input';
import Select from '../components/atoms/Select';

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const { data, loading, error, refetch } = useFetch('https://jsonplaceholder.typicode.com/users');

  const [search, setSearch] = useState('');
  const [cityFilter, setCityFilter] = useState('all');
  const [page, setPage] = useState(1);
  const perPage = 5;

  useEffect(() => {
AOS.init({
  duration: 700,
  once: true,
  easing: 'ease-in-out',
  offset: -8000 
});
  }, []);

  const cities = useMemo(() => {
    if (!data) return [];
    const setCities = new Set(data.map(u => u.address?.city).filter(Boolean));
    return ['all', ...Array.from(setCities)];
  }, [data]);

  const filtered = useMemo(() => {
    if (!data) return [];
    const s = search.trim().toLowerCase();
    let arr = data.filter(u => u.name.toLowerCase().includes(s));
    if (cityFilter !== 'all') arr = arr.filter(u => (u.address?.city || '') === cityFilter);
    return arr;
  }, [data, search, cityFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));

  const pageData = useMemo(() => {
    const start = (page - 1) * perPage;
    return filtered.slice(start, start + perPage);
  }, [filtered, page]);

  const handlePageChange = useCallback(p => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const options = cities.map(c => ({
    value: c,
    label: c === 'all' ? 'All Cities' : c,
  }));

  if (loading)
    return (
      <div className='flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-100'>
        <Spinner />
      </div>
    );

  if (error)
    return (
      <div className='p-6 max-w-lg mx-auto text-center bg-red-50 rounded-xl shadow-lg'>
        <p className='text-red-700 font-medium'>⚠️ Failed to load data: {error}</p>
        <Button className='mt-4' onClick={refetch}>
          Retry
        </Button>
      </div>
    );

  return (
    <div className='p-4 sm:p-6 max-w-7xl mx-auto  min-h-screen'>
      {/* Header */}
      <header className='flex flex-col sm:flex-row items-center justify-between mb-8 gap-4 bg-gradient-to-r from-white via-gray-50 to-gray-50 px-6 py-5 rounded-xl shadow-sm border border-gray-200  backdrop-blur-sm' data-aos='fade-up'>
        <div className='space-y-1'>
          <h1 className='text-3xl font-extrabold text-gray-800 flex items-center gap-2'>
            📊 <span className='bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent'>Dashboard</span>
          </h1>
          <p className='text-sm text-gray-500'>
            Welcome back, <span className='font-semibold text-gray-700'>{user?.name}</span>
          </p>
        </div>

        <Button className='!w-fit bg-red-500 hover:bg-red-600 text-white px-6 py-2.5  rounded-full shadow-md hover:shadow-lg transition-all duration-300 ease-in-out transform hover:-translate-y-0.5' onClick={logout}>
          🚪 Logout
        </Button>
      </header>

      {/* Search & Filter */}
      <section className=' relative z-[100]  bg-gradient-to-r from-white via-gray-50 to-gray-50  px-6 py-5 rounded-xl shadow-sm border border-gray-200  backdrop-blur-sm mb-8' data-aos='fade-up'>
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
          <Input
            label='🔍 Search by Name'
            type='text'
            value={search}
            onChange={e => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder='Type a name...'
          />

          <Select
            label='🏙 Filter by City'
            options={options}
            value={cityFilter}
            onChange={val => {
              setCityFilter(val);
              setPage(1);
            }}
          />
        </div>
      </section>

      {/* Table */}
      <section
        className='bg-gradient-to-r from-white via-gray-50 to-gray-50  px-6 py-5 rounded-xl shadow-sm border border-gray-200  backdrop-blur-sm 
             transition-all duration-300'
        data-aos='fade-up'
        data-aos-delay='150'>
        {pageData.length > 0 ? (
          <>
            <Table data={pageData} />

            {/* Results Info */}
            <div className='mt-4 text-sm text-gray-500 text-center sm:text-left'>
              Showing <span className='font-semibold text-gray-800'>{pageData.length}</span> of <span className='font-semibold text-gray-800'>{filtered.length}</span> results
            </div>

            {/* Pagination */}
            <div className='mt-4'>
              <Pagination page={page} totalPages={totalPages} onChange={handlePageChange} />
            </div>
          </>
        ) : (
          // No Results Found State
          <div className='flex flex-col items-center justify-center py-10 text-center'>
            <div className='w-16 h-16 mb-4 flex items-center justify-center rounded-full bg-red-100 text-red-500 text-3xl shadow-inner'>🔍</div>
            <p className='text-lg font-semibold text-gray-700 mb-1'>No results found</p>
            <p className='text-sm text-gray-500 mb-4'>Try adjusting your search or filter criteria.</p>
            <Button
              className='w-fit bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-xl shadow transition-all'
              onClick={() => {
                setSearch('');
                setCityFilter('all');
                setPage(1);
              }}>
              Reset Filters
            </Button>
          </div>
        )}
      </section>
    </div>
  );
}
