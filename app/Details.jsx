import React from 'react';
import { View, Text, Image } from 'react-native';
import { useRoute } from '@react-navigation/native';
import Pdf from '../components/PDF/Pdf';

const Details = () => {
  const route = useRoute();
  const { items } = route.params;

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>
        {items.name}
      </Text>
      <Pdf />
    </View>
  );
};

export default Details;