import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Button,
    FlatList,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { Employee, fetchEmployeesAPI } from './deploy';

export default function App() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchEmployees = async () => {
    setLoading(true);
    setError(false);

    try {
      const data = await fetchEmployeesAPI();
      setEmployees(data);
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // ✅ Filter salary > 500000
  const filteredEmployees = employees.filter(
    (emp) => emp.employee_salary > 500000
  );

  // ✅ Background color
  const getBackgroundColor = (age: number) => {
    if (age >= 50) return 'green';
    if (age >= 40) return 'yellow';
    if (age >= 30) return 'blue';
    if (age >= 20) return 'red';
    return 'white';
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading employees...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text>Failed to load data</Text>
        <Button title="Reload" onPress={fetchEmployees} />
      </View>
    );
  }

  if (filteredEmployees.length === 0) {
    return (
      <View style={styles.center}>
        <Text>No employees found</Text>
        <Button title="Reload" onPress={fetchEmployees} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Button title="Reload" onPress={fetchEmployees} />

      <FlatList
        data={filteredEmployees}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View
            style={[
              styles.card,
              { backgroundColor: getBackgroundColor(item.employee_age) },
            ]}
          >
            <Text>Name: {item.employee_name}</Text>
            <Text>Salary: {item.employee_salary}</Text>
            <Text>Age: {item.employee_age}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    padding: 16,
    marginVertical: 8,
    borderRadius: 10,
  },
});