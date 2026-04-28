import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../theme/theme';

const TaskCard = ({ task, onDelete, onPress }) => {
  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      // Si no es una fecha válida (NaN), devolvemos el string original
      if (isNaN(date.getTime())) return dateString;
      
      return `${date.toLocaleDateString()} ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    } catch (e) {
      return dateString;
    }
  };

  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(task)}>
      <View style={styles.info}>
        <Text style={styles.title}>{task.title}</Text>
        <Text style={styles.description}>{task.description}</Text>
        <Text style={styles.details}>{formatDate(task.date)} - Priority: {task.priority}</Text>
      </View>
      
      <TouchableOpacity 
        style={styles.deleteButton} 
        onPress={() => onDelete(task.id)}
      >
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    padding: SPACING.medium,
    borderRadius: BORDER_RADIUS.large,
    marginVertical: SPACING.small,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 3,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: FONT_SIZES.large,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  description: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  details: {
    fontSize: FONT_SIZES.small,
    color: COLORS.textLight,
    marginTop: 4,
  },
  deleteButton: {
    backgroundColor: COLORS.error,
    padding: SPACING.small,
    borderRadius: BORDER_RADIUS.small,
    marginLeft: 10,
  },
  deleteText: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
});

export default TaskCard;
