"use client";

import { useState, useEffect } from "react";
import { fetchCars } from "@utils";
import { FilterProps, CarProps, CarsResponse } from "@types";
import { fuels, yearsOfProduction } from "@constants";
import { CarCard, ShowMore, SearchBar, CustomFilter, Hero } from "@components";

export default function Home() {
  const [allCars, setAllCars] = useState<CarsResponse>({ cars: [], message: "" });
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<FilterProps>({
    manufacturer: "",
    year: undefined,
    fuel: "",
    limit: 10,
    model: "",
  });

  useEffect(() => {
    const loadCars = async () => {
      setLoading(true);
      try {
        const result = await fetchCars(filters);
        setAllCars(result);
      } catch (error) {
        console.error("Failed to fetch cars:", error);
        setAllCars({ cars: [], message: "Failed to load cars" });
      } finally {
        setLoading(false);
      }
    };

    loadCars();
  }, [filters]);

  const updateFilters = (newFilters: Partial<FilterProps>) => {
    setFilters(prev => ({ ...prev, ...newFilters, limit: 10 })); // Reset limit when filters change
  };

  const handleShowMore = () => {
    setFilters(prev => ({ ...prev, limit: (prev.limit || 10) + 10 }));
  };

  const handleSearch = (manufacturer: string, model: string) => {
    setFilters(prev => ({ ...prev, manufacturer, model, limit: 10 }));
  };

  const isDataEmpty = !Array.isArray(allCars.cars) || allCars.cars.length < 1 || !allCars.cars;

  return (
    <main className='overflow-hidden'>
      <Hero />

      <div className='mt-12 padding-x padding-y max-width' id='discover'>
        <div className='home__text-container'>
          <h1 className='text-4xl font-extrabold'>Car Catalogue</h1>
          <p>Explore out cars you might like</p>
        </div>

        <div className='home__filters'>
          <SearchBar onSearch={handleSearch} />

          <div className='home__filter-container'>
            <CustomFilter title='fuel' options={fuels} onFilterChange={updateFilters} />
            <CustomFilter title='year' options={yearsOfProduction} onFilterChange={updateFilters} />
          </div>
        </div>

        {loading ? (
          <div className='home__error-container'>
            <h2 className='text-xl font-bold text-black'>Loading...</h2>
            <p>Fetching cars...</p>
          </div>
        ) : !isDataEmpty ? (
          <section>
            <div className='home__cars-wrapper'>
              {allCars?.cars?.map((car) => (
                <CarCard key={car.id || car._id} car={car} />
              ))}
            </div>

            <ShowMore
              pageNumber={(filters.limit || 10) / 10}
              isNext={(filters.limit || 10) > allCars.cars.length}
              onShowMore={handleShowMore}
            />
          </section>
        ) : (
          <div className='home__error-container'>
            <h2 className='text-xl font-bold text-black'>Oops, no results</h2>
            <p>{allCars?.message}</p>
          </div>
        )}
      </div>
    </main>
  );
}
