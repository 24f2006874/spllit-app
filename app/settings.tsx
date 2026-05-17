import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

export default function SettingsScreen() {
  const router = useRouter();
  const [locationEnabled, setLocationEnabled] = useState(true);

  const SettingsSection = ({
    title,
    items,
  }: {
    title: string;
    items: Array<{
      icon: string;
      label: string;
      subtitle?: string;
      value?: string;
      toggle?: boolean;
      onToggle?: (value: boolean) => void;
      onPress?: () => void;
      highlight?: boolean;
    }>;
  }) => {
    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <LinearGradient
          colors={['rgba(27, 28, 59, 0.6)', 'rgba(27, 28, 59, 0.3)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.settingsCard}
        >
          {items.map((item, index) => (
            <View key={index}>
              <TouchableOpacity
                style={[
                  styles.settingItem,
                  item.highlight && styles.settingItemHighlight,
                ]}
                onPress={item.onPress}
              >
                <View style={styles.settingItemLeft}>
                  <MaterialCommunityIcons
                    name={item.icon}
                    size={20}
                    color={
                      item.highlight ? '#C4FF0E' : '#C3CAAD'
                    }
                  />
                  <View style={styles.settingItemContent}>
                    <Text style={styles.settingItemLabel}>
                      {item.label}
                    </Text>
                    {item.subtitle && (
                      <Text style={styles.settingItemSubtitle}>
                        {item.subtitle}
                      </Text>
                    )}
                  </View>
                </View>

                {item.toggle !== undefined ? (
                  <Switch
                    value={item.toggle}
                    onValueChange={item.onToggle}
                    trackColor={{
                      false: 'rgba(67, 73, 51, 0.3)',
                      true: 'rgba(196, 255, 14, 0.2)',
                    }}
                    thumbColor={item.toggle ? '#C4FF0E' : '#8d9479'}
                  />
                ) : (
                  <View style={styles.settingItemRight}>
                    {item.value && (
                      <Text style={styles.settingItemValue}>
                        {item.value}
                      </Text>
                    )}
                    <MaterialCommunityIcons
                      name={
                        item.value
                          ? 'chevron-right'
                          : 'open-in-new'
                      }
                      size={18}
                      color="rgba(195, 202, 173, 0.5)"
                    />
                  </View>
                )}
              </TouchableOpacity>

              {index < items.length - 1 && (
                <View style={styles.divider} />
              )}
            </View>
          ))}
        </LinearGradient>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <MaterialCommunityIcons
              name="arrow-left"
              size={24}
              color="#C4FF0E"
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Settings</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Account Section */}
        <SettingsSection
          title="Account"
          items={[
            {
              icon: 'account',
              label: 'Personal Information',
              onPress: () => router.push('/edit-profile'),
            },
            {
              icon: 'lock',
              label: 'Login & Security',
              onPress: () => {},
            },
            {
              icon: 'credit-card',
              label: 'Payment Methods',
              onPress: () => {},
            },
          ]}
        />

        {/* Privacy & Safety Section */}
        <SettingsSection
          title="Privacy & Safety"
          items={[
            {
              icon: 'block-helper',
              label: 'Blocked Users',
              onPress: () => {},
            },
            {
              icon: 'map-marker',
              label: 'Share Live Location',
              subtitle: 'Visible to matched walkers',
              toggle: locationEnabled,
              onToggle: setLocationEnabled,
            },
            {
              icon: 'shield-check',
              label: 'Trust & Verification Center',
              onPress: () => {},
              highlight: true,
            },
          ]}
        />

        {/* App Settings Section */}
        <SettingsSection
          title="App"
          items={[
            {
              icon: 'moon-waning-crescent',
              label: 'Appearance',
              value: 'Dark',
              onPress: () => {},
            },
            {
              icon: 'translate',
              label: 'Language',
              value: 'English',
              onPress: () => {},
            },
          ]}
        />

        {/* Support Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          <LinearGradient
            colors={['rgba(27, 28, 59, 0.6)', 'rgba(27, 28, 59, 0.3)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.settingsCard}
          >
            {[
              {
                icon: 'help-circle',
                label: 'Help Center',
                openExternal: true,
              },
              {
                icon: 'bug-report',
                label: 'Report a Problem',
                openExternal: false,
              },
              {
                icon: 'information',
                label: 'About Spllit',
                version: 'v2.4.1',
              },
            ].map((item, index, arr) => (
              <View key={index}>
                <TouchableOpacity style={styles.settingItem}>
                  <View style={styles.settingItemLeft}>
                    <MaterialCommunityIcons
                      name={item.icon}
                      size={20}
                      color={
                        item.icon === 'bug-report'
                          ? '#ffb4ab'
                          : '#C3CAAD'
                      }
                    />
                    <Text style={styles.settingItemLabel}>
                      {item.label}
                    </Text>
                  </View>
                  <View style={styles.settingItemRight}>
                    {item.version && (
                      <Text style={styles.versionText}>
                        {item.version}
                      </Text>
                    )}
                    <MaterialCommunityIcons
                      name={
                        item.openExternal
                          ? 'open-in-new'
                          : 'chevron-right'
                      }
                      size={18}
                      color="rgba(195, 202, 173, 0.5)"
                    />
                  </View>
                </TouchableOpacity>

                {index < arr.length - 1 && (
                  <View style={styles.divider} />
                )}
              </View>
            ))}
          </LinearGradient>
        </View>

        {/* Logout Button */}
        <View style={styles.logoutSection}>
          <TouchableOpacity style={styles.logoutButton}>
            <MaterialCommunityIcons
              name="logout"
              size={18}
              color="#ffb4ab"
            />
            <Text style={styles.logoutButtonText}>Log Out</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F102F',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 22,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(141, 148, 121, 0.1)',
  },
  headerTitle: {
    color: '#E1E0FF',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.3,
  },
  section: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 11,
    color: 'rgba(195, 202, 173, 0.7)',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  settingsCard: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(141, 148, 121, 0.15)',
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  settingItemHighlight: {
    position: 'relative',
  },
  settingItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  settingItemContent: {
    gap: 2,
  },
  settingItemLabel: {
    color: '#E1E0FF',
    fontSize: 14,
    fontWeight: '500',
  },
  settingItemSubtitle: {
    color: '#C3CAAD',
    fontSize: 12,
    fontWeight: '400',
  },
  settingItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  settingItemValue: {
    color: '#C3CAAD',
    fontSize: 12,
  },
  versionText: {
    color: 'rgba(195, 202, 173, 0.4)',
    fontSize: 11,
    fontFamily: 'monospace',
    letterSpacing: 0.3,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(141, 148, 121, 0.1)',
    marginLeft: 52,
  },
  logoutSection: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 16,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 180, 171, 0.2)',
    backgroundColor: 'rgba(255, 180, 171, 0.05)',
  },
  logoutButtonText: {
    color: '#ffb4ab',
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 0.3,
  },
  bottomPadding: {
    height: 20,
  },
});
