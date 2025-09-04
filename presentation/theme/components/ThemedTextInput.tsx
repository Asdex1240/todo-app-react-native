import React from 'react';
import { StyleSheet, TextInput, TextInputProps, View } from 'react-native';
import { useThemeColor } from '../hooks/useThemeColor';
import { ThemedText } from './ThemedText';

interface Props extends TextInputProps {
  label: string;
  bottomLabel?: string;
}


const ThemedTextInput = ({label, bottomLabel, ...rest}: Props) => {

  const textColor = useThemeColor({}, 'text');

  return (
    <View>
      <ThemedText style={ styles.label } >{label}</ThemedText>
      <View style={[styles.input]}>
        <TextInput style={{ color: textColor }}  {...rest} />
      </View>
      <ThemedText style={ styles.bottomLabel } >{bottomLabel}</ThemedText>
    </View>
  )
}

export default ThemedTextInput;

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: 'grey',
    borderRadius: 5,
    padding: 10,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    fontWeight: 'bold',
  },
  bottomLabel: {
    fontSize: 12,
    marginTop: 5,
    color: 'grey',
  }
});
