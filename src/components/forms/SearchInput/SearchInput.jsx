import React from 'react';
import { TextInput } from '../TextInput/TextInput';
import { Search } from 'lucide-react';

export const SearchInput = ({ placeholder = 'Search crafts, artisans, or GI tags...', ...props }) => {
  return (
    <TextInput
      {...props}
      type="search"
      leftIcon={<Search size={18} />}
      placeholder={placeholder}
    />
  );
};
