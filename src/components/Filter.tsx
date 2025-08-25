import React from 'react';

interface FilterProps {
  options: string[];
  onFilterChange: (selectedFilters: string[]) => void;
}

const Filter: React.FC<FilterProps> = ({ options, onFilterChange }) => {
  const [selectedFilters, setSelectedFilters] = React.useState<string[]>([]);

  const handleCheckboxChange = (option: string) => {
    setSelectedFilters((prev) => {
      if (prev.includes(option)) {
        return prev.filter((item) => item !== option);
      } else {
        return [...prev, option];
      }
    });
  };

  React.useEffect(() => {
    onFilterChange(selectedFilters);
  }, [selectedFilters, onFilterChange]);

  return (
    <div className="flex flex-col">
      {options.map((option) => (
        <label key={option} className="flex items-center">
          <input
            type="checkbox"
            checked={selectedFilters.includes(option)}
            onChange={() => handleCheckboxChange(option)}
            className="mr-2"
          />
          {option}
        </label>
      ))}
    </div>
  );
};

export default Filter;