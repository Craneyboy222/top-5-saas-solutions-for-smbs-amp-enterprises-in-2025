import React from 'react';

interface SortProps {
  options: string[];
  onSortChange: (option: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, onSortChange }) => {
  const [selectedOption, setSelectedOption] = React.useState(options[0]);

  const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedOption(event.target.value);
    onSortChange(event.target.value);
  };

  return (
    <div className="flex items-center">
      <select
        value={selectedOption}
        onChange={handleSelectChange}
        className="border p-2 rounded"
        aria-label="Sort Options"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Sort;