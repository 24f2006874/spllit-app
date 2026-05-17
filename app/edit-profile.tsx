import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

export default function EditProfileScreen() {
  const router = useRouter();
  const [name, setName] = useState('Alex Rivera');
  const [username, setUsername] = useState('alex_rides');
  const [bio, setBio] = useState(
    'Stanford \'25 | Commuting from SJ to Palo Alto. Always down for a good podcast.'
  );

  // Avatar customization
  const [hairStyle, setHairStyle] = useState(40);
  const [glasses, setGlasses] = useState(10);

  // Travel vibes
  const [vibes, setVibes] = useState({
    quiet: true,
    chatty: false,
    music: true,
    workMode: false,
  });

  const toggleVibe = (vibe: string) => {
    setVibes((prev) => ({
      ...prev,
      [vibe]: !prev[vibe],
    }));
  };

  const outfitColors = ['#ffb3b0', '#1b1c3b', '#C4FF0E', '#ffffff', '#901822'];
  const [outfitColor, setOutfitColor] = useState(0);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#C4FF0E" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Edit Profile</Text>
          <TouchableOpacity style={styles.saveButton}>
            <Text style={styles.saveButtonText}>Save</Text>
          </TouchableOpacity>
        </View>

        {/* Avatar Customization */}
        <View style={styles.avatarSection}>
          <View style={styles.avatarWrapper}>
            <View style={styles.avatarGlow} />
            <View style={styles.avatarContainer}>
              <Image
                source={{
                  uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAG0edJ5g1of8GELcwcGK_9aqoT1-pf60CtmpwTwn8rmr2sA7zFySUxc7jnyBK1Mx7xs0yeowKbZh1fkxLlu5H7n49ZHuaWQC4ICon0qPp7ksEPRQIXA7JTyyXi-xEU58vEVRujRL9zEBgp1tqSoalzDcoMfFqdhWUq3PoTxukFc5U7cotNr0HNWvXf-kFBmWfkNN46wO4HmagkARv0yRiT27UqmCqt2NddHXQ6peQ8rP9C7gFZuJfh2_izFyew_hNvxIndXNFERG0i',
                }}
                style={styles.avatar}
              />
              <View style={styles.editOverlay}>
                <MaterialCommunityIcons
                  name="pencil"
                  size={32}
                  color="#C4FF0E"
                />
              </View>
            </View>

            {/* 3D Rotation Button */}
            <View style={styles.rotationButton}>
              <MaterialCommunityIcons
                name="rotate-3d"
                size={20}
                color="#151F00"
              />
            </View>
          </View>
          <Text style={styles.avatarHint}>Tap to customize 3D Avatar</Text>

          {/* Customization Sliders */}
          <LinearGradient
            colors={['rgba(27, 28, 59, 0.8)', 'rgba(27, 28, 59, 0.4)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.slidersPanel}
          >
            {/* Hair Style Slider */}
            <View style={styles.sliderGroup}>
              <View style={styles.sliderHeader}>
                <View style={styles.sliderLabelContainer}>
                  <MaterialCommunityIcons
                    name="face"
                    size={16}
                    color="#C3CAAD"
                  />
                  <Text style={styles.sliderLabel}>Hair Style</Text>
                </View>
                <Text style={styles.sliderValue}>
                  {Math.round(hairStyle / 25)}
                </Text>
              </View>
              <View style={styles.sliderTrack}>
                <LinearGradient
                  colors={['#C4FF0E', '#bcf600']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={[
                    styles.sliderFill,
                    { width: `${hairStyle}%` },
                  ]}
                />
                <View
                  style={[
                    styles.sliderThumb,
                    { left: `${hairStyle}%` },
                  ]}
                />
              </View>
            </View>

            {/* Glasses Slider */}
            <View style={styles.sliderGroup}>
              <View style={styles.sliderHeader}>
                <View style={styles.sliderLabelContainer}>
                  <MaterialCommunityIcons
                    name="glasses"
                    size={16}
                    color="#C3CAAD"
                  />
                  <Text style={styles.sliderLabel}>Glasses</Text>
                </View>
                <Text style={styles.sliderValue}>
                  {Math.round(glasses / 25)}
                </Text>
              </View>
              <View style={styles.sliderTrack}>
                <LinearGradient
                  colors={['#C4FF0E', '#bcf600']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={[
                    styles.sliderFill,
                    { width: `${glasses}%` },
                  ]}
                />
                <View
                  style={[
                    styles.sliderThumb,
                    { left: `${glasses}%` },
                  ]}
                />
              </View>
            </View>

            {/* Outfit Color */}
            <View style={styles.sliderGroup}>
              <View style={styles.sliderHeader}>
                <View style={styles.sliderLabelContainer}>
                  <MaterialCommunityIcons
                    name="palette"
                    size={16}
                    color="#C3CAAD"
                  />
                  <Text style={styles.sliderLabel}>Outfit Color</Text>
                </View>
              </View>
              <View style={styles.colorPicker}>
                {outfitColors.map((color, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => setOutfitColor(index)}
                    style={[
                      styles.colorOption,
                      {
                        backgroundColor: color,
                        borderWidth: outfitColor === index ? 3 : 1,
                        borderColor:
                          outfitColor === index ? '#C4FF0E' : '#434933',
                        shadowOpacity:
                          outfitColor === index ? 0.3 : 0,
                      },
                    ]}
                  />
                ))}
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* Personal Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Details</Text>

          {/* Name Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Name</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholderTextColor="rgba(225, 224, 255, 0.5)"
            />
          </View>

          {/* Username Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Username</Text>
            <View style={styles.usernameInput}>
              <Text style={styles.usernamePrefix}>@</Text>
              <TextInput
                style={styles.inputField}
                value={username}
                onChangeText={setUsername}
                placeholderTextColor="rgba(225, 224, 255, 0.5)"
              />
            </View>
          </View>

          {/* Bio Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Bio</Text>
            <TextInput
              style={[styles.input, styles.bioInput]}
              value={bio}
              onChangeText={setBio}
              placeholderTextColor="rgba(225, 224, 255, 0.5)"
              multiline
              numberOfLines={4}
            />
          </View>
        </View>

        {/* Travel Vibes */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderWithIcon}>
            <MaterialCommunityIcons
              name="equalizer"
              size={20}
              color="#ffb3b0"
            />
            <Text style={styles.sectionTitle}>Travel Vibes</Text>
          </View>
          <View style={styles.vibesGrid}>
            <TouchableOpacity
              onPress={() => toggleVibe('quiet')}
              style={[
                styles.vibeButton,
                vibes.quiet && styles.vibeButtonActive,
              ]}
            >
              <MaterialCommunityIcons
                name="volume-mute"
                size={18}
                color={vibes.quiet ? '#151F00' : '#C3CAAD'}
              />
              <Text
                style={[
                  styles.vibeButtonText,
                  vibes.quiet && styles.vibeButtonTextActive,
                ]}
              >
                Quiet
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => toggleVibe('chatty')}
              style={[
                styles.vibeButton,
                vibes.chatty && styles.vibeButtonActive,
              ]}
            >
              <MaterialCommunityIcons
                name="forum"
                size={18}
                color={vibes.chatty ? '#151F00' : '#C3CAAD'}
              />
              <Text
                style={[
                  styles.vibeButtonText,
                  vibes.chatty && styles.vibeButtonTextActive,
                ]}
              >
                Chatty
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => toggleVibe('music')}
              style={[
                styles.vibeButton,
                vibes.music && styles.vibeButtonActive,
              ]}
            >
              <MaterialCommunityIcons
                name="music"
                size={18}
                color={vibes.music ? '#151F00' : '#C3CAAD'}
              />
              <Text
                style={[
                  styles.vibeButtonText,
                  vibes.music && styles.vibeButtonTextActive,
                ]}
              >
                Music
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => toggleVibe('workMode')}
              style={[
                styles.vibeButton,
                vibes.workMode && styles.vibeButtonActive,
              ]}
            >
              <MaterialCommunityIcons
                name="laptop"
                size={18}
                color={vibes.workMode ? '#151F00' : '#C3CAAD'}
              />
              <Text
                style={[
                  styles.vibeButtonText,
                  vibes.workMode && styles.vibeButtonTextActive,
                ]}
              >
                Work Mode
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Connected Institutes */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderWithIcon}>
            <MaterialCommunityIcons name="school" size={20} color="#C4FF0E" />
            <Text style={styles.sectionTitle}>Connected Institutes</Text>
          </View>

          <LinearGradient
            colors={['rgba(27, 28, 59, 0.8)', 'rgba(27, 28, 59, 0.4)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.instituteCard}
          >
            <View style={styles.instituteIcon}>
              <MaterialCommunityIcons
                name="bank"
                size={24}
                color="#E1E0FF"
              />
            </View>
            <View style={styles.instituteInfo}>
              <Text style={styles.instituteName}>Stanford University</Text>
              <Text style={styles.instituteEmail}>alex@stanford.edu</Text>
            </View>
            <View style={styles.instituteCheckIcon}>
              <MaterialCommunityIcons
                name="check-circle"
                size={24}
                color="#C4FF0E"
              />
            </View>
          </LinearGradient>

          <TouchableOpacity style={styles.addInstituteButton}>
            <MaterialCommunityIcons name="plus" size={20} color="#C3CAAD" />
            <Text style={styles.addInstituteText}>Add Institute Email</Text>
          </TouchableOpacity>
        </View>

        {/* Linked Accounts */}
        <View style={[styles.section, styles.lastSection]}>
          <View style={styles.sectionHeaderWithIcon}>
            <MaterialCommunityIcons
              name="link"
              size={20}
              color="#C3CAAD"
            />
            <Text style={styles.sectionTitle}>Linked Accounts</Text>
          </View>

          <View style={styles.accountsGrid}>
            <TouchableOpacity style={styles.accountButton}>
              <MaterialCommunityIcons
                name="google"
                size={24}
                color="#E1E0FF"
              />
              <Text style={styles.accountButtonText}>Google</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.accountButton, styles.accountButtonConnected]}>
              <MaterialCommunityIcons
                name="apple"
                size={24}
                color="#E1E0FF"
              />
              <Text style={styles.accountButtonText}>Apple</Text>
            </TouchableOpacity>
          </View>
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
    color: '#C4FF0E',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  saveButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(196, 255, 14, 0.1)',
  },
  saveButtonText: {
    color: '#C4FF0E',
    fontWeight: '600',
    fontSize: 14,
  },
  avatarSection: {
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 24,
    gap: 16,
  },
  avatarWrapper: {
    position: 'relative',
    alignItems: 'center',
  },
  avatarGlow: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#C4FF0E',
    opacity: 0.08,
  },
  avatarContainer: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#262747',
    borderWidth: 1,
    borderColor: 'rgba(141, 148, 121, 0.2)',
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  editOverlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 80,
  },
  rotationButton: {
    position: 'absolute',
    bottom: -5,
    right: -5,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#C4FF0E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarHint: {
    fontSize: 12,
    color: '#C3CAAD',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    fontWeight: '500',
  },
  slidersPanel: {
    width: '100%',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(141, 148, 121, 0.2)',
    gap: 16,
  },
  sliderGroup: {
    gap: 8,
  },
  sliderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sliderLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sliderLabel: {
    fontSize: 12,
    color: '#C3CAAD',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  sliderValue: {
    fontSize: 12,
    color: '#C4FF0E',
    fontFamily: 'monospace',
  },
  sliderTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#090a29',
    overflow: 'hidden',
    position: 'relative',
  },
  sliderFill: {
    height: '100%',
    borderRadius: 3,
  },
  sliderThumb: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#ffffff',
    top: -3,
  },
  colorPicker: {
    flexDirection: 'row',
    gap: 12,
  },
  colorOption: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  section: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    gap: 12,
  },
  lastSection: {
    paddingBottom: 100,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E1E0FF',
    letterSpacing: 0.3,
  },
  sectionHeaderWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  inputGroup: {
    gap: 6,
  },
  inputLabel: {
    fontSize: 12,
    color: '#C3CAAD',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  input: {
    backgroundColor: '#090a29',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#E1E0FF',
    fontSize: 14,
    borderWidth: 1,
    borderColor: 'rgba(141, 148, 121, 0.1)',
  },
  bioInput: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  usernameInput: {
    backgroundColor: '#090a29',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: 'rgba(141, 148, 121, 0.1)',
    flexDirection: 'row',
    alignItems: 'center',
  },
  usernamePrefix: {
    color: '#C3CAAD',
    fontSize: 14,
    marginRight: 4,
  },
  inputField: {
    flex: 1,
    color: '#E1E0FF',
    fontSize: 14,
  },
  vibesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  vibeButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#171837',
    borderWidth: 1,
    borderColor: 'rgba(141, 148, 121, 0.2)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  vibeButtonActive: {
    backgroundColor: 'rgba(196, 255, 14, 0.1)',
    borderColor: '#C4FF0E',
  },
  vibeButtonText: {
    fontSize: 12,
    color: '#C3CAAD',
    fontWeight: '500',
  },
  vibeButtonTextActive: {
    color: '#C4FF0E',
  },
  instituteCard: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(141, 148, 121, 0.2)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  instituteIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#313252',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(141, 148, 121, 0.2)',
  },
  instituteInfo: {
    flex: 1,
    gap: 2,
  },
  instituteName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#E1E0FF',
  },
  instituteEmail: {
    fontSize: 12,
    color: '#C3CAAD',
  },
  instituteCheckIcon: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addInstituteButton: {
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#171837',
    borderWidth: 1,
    borderColor: 'rgba(141, 148, 121, 0.2)',
    borderStyle: 'dashed',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  addInstituteText: {
    fontSize: 12,
    color: '#C3CAAD',
    fontWeight: '500',
  },
  accountsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  accountButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(27, 28, 59, 0.6)',
    borderWidth: 1,
    borderColor: 'rgba(141, 148, 121, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  accountButtonConnected: {
    backgroundColor: 'rgba(196, 255, 14, 0.05)',
    borderColor: 'rgba(196, 255, 14, 0.3)',
  },
  accountButtonText: {
    fontSize: 12,
    color: '#E1E0FF',
    fontWeight: '500',
  },
  bottomPadding: {
    height: 20,
  },
});
