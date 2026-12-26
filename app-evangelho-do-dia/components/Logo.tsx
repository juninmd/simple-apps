import React from 'react';
import { Image } from 'react-native';

const LOGO = require('../assets/logo-mark.png');

export const Logo: React.FC<{ size: number }> = ({ size }) => (
  <Image source={LOGO} style={{ width: size, height: size }} accessible={false} />
);
