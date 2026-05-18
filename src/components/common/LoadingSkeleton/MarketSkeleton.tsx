import React from 'react';
import { StyleSheet, View } from 'react-native';

import LoadingSkeleton from '.';

export const MarketDetailSkeleton: React.FC = () => (
  <View style={styles.container}>
    <View style={styles.header}>
      <LoadingSkeleton width={60} height={60} style={styles.icon} />
      <View style={styles.headerText}>
        <LoadingSkeleton width={200} height={32} style={styles.title} />
        <LoadingSkeleton width={120} height={24} />
      </View>
    </View>

    <View style={styles.priceSection}>
      <LoadingSkeleton width={150} height={40} style={styles.price} />
      <LoadingSkeleton width={100} height={20} />
    </View>

    <View style={styles.tabs}>
      <LoadingSkeleton width={80} height={36} />
      <LoadingSkeleton width={80} height={36} />
      <LoadingSkeleton width={80} height={36} />
      <LoadingSkeleton width={80} height={36} />
    </View>

    <View style={styles.chart}>
      <LoadingSkeleton width="100%" height={200} />
    </View>

    <View style={styles.stats}>
      <LoadingSkeleton width="100%" height={60} />
      <LoadingSkeleton width="100%" height={60} />
      <LoadingSkeleton width="100%" height={60} />
    </View>
  </View>
);

export const MarketListItemSkeleton: React.FC = () => (
  <View style={styles.listItem}>
    <LoadingSkeleton width={40} height={40} style={styles.listIcon} />
    <View style={styles.listContent}>
      <LoadingSkeleton width={120} height={20} />
      <LoadingSkeleton width={80} height={16} />
    </View>
    <View style={styles.listPrice}>
      <LoadingSkeleton width={80} height={20} />
      <LoadingSkeleton width={60} height={16} />
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  icon: {
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  title: {
    marginBottom: 8,
  },
  priceSection: {
    marginBottom: 24,
  },
  price: {
    marginBottom: 8,
  },
  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  chart: {
    marginBottom: 24,
  },
  stats: {
    gap: 12,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginBottom: 8,
  },
  listIcon: {
    marginRight: 12,
  },
  listContent: {
    flex: 1,
  },
  listPrice: {
    alignItems: 'flex-end',
  },
});
