import React, { useState } from 'react';
import { TextInput } from '../TextInput/TextInput';
import { Eye, EyeOff } from 'lucide-react';

export const PasswordInput = (props) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <TextInput
      {...props}
      type={showPassword ? 'text' : 'password'}
      rightIcon={showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
      onRightIconClick={() => setShowPassword(!showPassword)}
    />
  );
};
