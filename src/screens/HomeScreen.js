import React, { useContext } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { TaskContext } from '../context/TaskContext';
import TaskCard from '../components/TaskCard';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../theme/theme';
import { NAVIGATION_ROUTES } from '../utils/constants';

const HomeScreen = ({ navigation }) => {
  const { tasks, totalTasks, deleteTask, clearTasks } = useContext(TaskContext);

  const handleClearAll = () => {
    Alert.alert(
      'Clear All Tasks',
      'Are you sure you want to delete all tasks?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Yes, Delete All', style: 'destructive', onPress: clearTasks },
      ]
    );
  };

  const handleSelectTask = (task) => {
    navigation.navigate(NAVIGATION_ROUTES.ADD_TASK, { taskToEdit: task });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.headerTitle}>My Tasks</Text>
            <Text style={styles.headerSubtitle}>Total: {totalTasks}</Text>
          </View>
          
          {tasks.length > 0 && (
            <TouchableOpacity style={styles.clearButton} onPress={handleClearAll}>
              <Text style={styles.clearButtonText}>Clear All</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskCard 
            task={item} 
            onDelete={deleteTask} 
            onPress={handleSelectTask}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No tasks yet. Tap + to add one!</Text>
        }
        contentContainerStyle={styles.listContent}
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate(NAVIGATION_ROUTES.ADD_TASK)}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    padding: SPACING.large,
    backgroundColor: COLORS.primary,
  },
  headerTitle: {
    fontSize: FONT_SIZES.extraLarge,
    fontWeight: 'bold',
    color: COLORS.textOnPrimary,
  },
  headerSubtitle: {
    fontSize: FONT_SIZES.medium,
    color: '#e0e0e0',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  clearButton: {
    backgroundColor: COLORS.overlay,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: BORDER_RADIUS.small,
    borderWidth: 1,
    borderColor: COLORS.white,
  },
  clearButtonText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: FONT_SIZES.small,
  },
  listContent: {
    padding: 10,
    paddingBottom: 80,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    color: COLORS.textLight,
    fontSize: FONT_SIZES.medium,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    backgroundColor: COLORS.primary,
    width: 60,
    height: 60,
    borderRadius: BORDER_RADIUS.round,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  fabText: {
    fontSize: 30,
    color: COLORS.white,
    lineHeight: 30,
  },
});

export default HomeScreen;
