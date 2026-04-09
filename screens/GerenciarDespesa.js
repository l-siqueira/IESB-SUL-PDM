import { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

function GerenciarDespesa() {
  const [valor, setValor] = useState('');
  const [data, setData] = useState(new Date());
  const [descricao, setDescricao] = useState('');
  const [showPicker, setShowPicker] = useState(false);

  function onChange(event, selectedDate) {
    const currentDate = selectedDate || data;
    setShowPicker(false);
    setData(currentDate);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Valor da Despesa</Text>
      <TextInput
        style={styles.input}
        keyboardType="decimal-pad"
        onChangeText={setValor}
        value={valor}
      />
      <Text style={styles.label}>Data da Despesa</Text>
      <Pressable onPress={() => setShowPicker(true)}>
        <View style={styles.input}>
          <Text>{data.toLocaleDateString('pt-BR')}</Text>
        </View>
      </Pressable>
      {showPicker && (
        <DateTimePicker
          value={data}
          mode="date"
          display="default"
          onChange={onChange}
        />
      )}
      <Text style={styles.label}>Descrição</Text>
      <TextInput
        style={[styles.input, styles.inputMultiline]}
        multiline={true}
        onChangeText={setDescricao}
        value={descricao}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#3e0463',
  },
  label: {
    fontSize: 12,
    color: 'white',
    marginBottom: 4,
  },
  input: {
    backgroundColor: '#f4ecf7',
    color: '#3e0463',
    padding: 6,
    borderRadius: 6,
    fontSize: 18,
    marginBottom: 16,
  },
  inputMultiline: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
});

export default GerenciarDespesa;
