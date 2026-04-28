import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { TaskContext } from '../context/TaskContext';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../theme/theme';
import { PRIORITY_LIST, DEFAULT_TASK_VALUES } from '../utils/constants';

const AddTaskScreen = ({ navigation, route }) => {
  const { addTask, updateTask } = useContext(TaskContext);
  const taskToEdit = route.params?.taskToEdit;
  const isEditing = !!taskToEdit;

  const [title, setTitle] = useState(taskToEdit?.title || '');
  const [description, setDescription] = useState(taskToEdit?.description || '');
  
  // Inicializar fecha: si editamos, convertimos el string a Date, si no, fecha actual
  const [date, setDate] = useState(taskToEdit?.date ? new Date(taskToEdit.date) : new Date());
  const [priority, setPriority] = useState(taskToEdit?.priority || DEFAULT_TASK_VALUES.PRIORITY);
  
  // Estados para el selector
  const [showPicker, setShowPicker] = useState(false);
  const [pickerMode, setPickerMode] = useState('date'); // 'date' o 'time'

  React.useLayoutEffect(() => {
    navigation.setOptions({
      title: isEditing ? 'Edit Task' : 'Create New Task',
    });
  }, [navigation, isEditing]);

  const onDateChange = (event, selectedDate) => {
    // Si el usuario cancela, cerramos el picker y no hacemos nada
    if (event.type === 'dismissed') {
      setShowPicker(false);
      return;
    }

    const currentDate = selectedDate || date;
    setShowPicker(Platform.OS === 'ios'); // En iOS se mantiene abierto hasta confirmar
    setDate(currentDate);
    
    // En Android, cerramos explícitamente después de seleccionar
    if (Platform.OS === 'android') {
      setShowPicker(false);
    }
  };

  const showMode = (mode) => {
    setShowPicker(true);
    setPickerMode(mode);
  };

  const handleSave = () => {
    if (!title || !description) {
      Alert.alert('Error', 'Please fill in Title and Description');
      return;
    }

    const taskData = {
      title,
      description,
      date: date.toISOString(), // Guardamos en formato ISO para consistencia
      priority,
    };

    if (isEditing) {
      updateTask({ ...taskData, id: taskToEdit.id });
    } else {
      addTask(taskData);
    }
    
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Task Title</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter title"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Enter description"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Text style={styles.label}>Time/Date</Text>
      <View style={styles.dateTimeContainer}>
        <TouchableOpacity 
          style={styles.dateTimeButton} 
          onPress={() => showMode('date')}
        >
          <Text style={styles.dateTimeText}>📅 {date.toLocaleDateString()}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.dateTimeButton} 
          onPress={() => showMode('time')}
        >
          <Text style={styles.dateTimeText}>⏰ {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text>
        </TouchableOpacity>
      </View>

      {showPicker && (
        <DateTimePicker
          value={date}
          mode={pickerMode}
          is24Hour={true}
          display="default"
          onChange={onDateChange}
        />
      )}

      <Text style={styles.label}>Priority</Text>
      <View style={styles.priorityContainer}>
        {PRIORITY_LIST.map((p) => (
          <TouchableOpacity
            key={p}
            style={[
              styles.priorityButton,
              priority === p && styles.priorityButtonActive,
            ]}
            onPress={() => setPriority(p)}
          >
            <Text style={priority === p ? styles.priorityTextActive : styles.priorityText}>
              {p}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>{isEditing ? 'Update Task' : 'Save Task'}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: SPACING.large,
    backgroundColor: COLORS.white,
  },
  label: {
    fontSize: FONT_SIZES.medium,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: SPACING.small,
    marginTop: SPACING.medium,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: BORDER_RADIUS.medium,
    padding: 12,
    fontSize: FONT_SIZES.medium,
    color: COLORS.textPrimary,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  dateTimeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dateTimeButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: BORDER_RADIUS.medium,
    padding: 12,
    marginHorizontal: 5,
    backgroundColor: '#f9f9f9',
    alignItems: 'center',
  },
  dateTimeText: {
    fontSize: FONT_SIZES.medium,
    color: COLORS.textPrimary,
  },
  priorityContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.extraLarge,
  },
  priorityButton: {
    flex: 1,
    padding: 10,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.medium,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  priorityButtonActive: {
    backgroundColor: COLORS.primary,
  },
  priorityText: {
    color: COLORS.primary,
  },
  priorityTextActive: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  saveButton: {
    backgroundColor: COLORS.secondary,
    padding: SPACING.medium,
    borderRadius: BORDER_RADIUS.medium,
    alignItems: 'center',
  },
  saveButtonText: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.large,
    fontWeight: 'bold',
  },
});

export default AddTaskScreen;
