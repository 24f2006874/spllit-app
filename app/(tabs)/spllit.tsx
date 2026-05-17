import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable,
  Image,
  SafeAreaView,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

interface Experience {
  id: string;
  title: string;
  price: string;
  image: string;
  host: {
    name: string;
    rating: number;
    image: string;
  };
  tags: string[];
  spotsLeft?: string;
}

export default function ExperiencesScreen() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('Adventure');
  const [searchText, setSearchText] = useState('');

  const categories = ['Adventure', 'Food & Drink', 'Cultural', 'Nightlife', 'Workshops'];

  const featuredExperience = {
    id: 'featured',
    title: 'Midnight Desert Safari',
    price: '$85/person',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCq8oFNocnGsbGatczu57tjF9XIFXCNbR9nEOfs_1ZezYGBovVQ9XH_3QbvpVrtkUD_jfGX8VRC-Cr2Ev3uc_369VtVI9DVc4Sd7iKIvvyhZQetDiCOBopM--r7j48paSTKmWb_huXT-mg4qjAxRUnAYUPwmQWM9xHwNtmAZ40tXZblWpfx7brsAJzhfOJGzC6UoE4G4pYzohjr8XR1jzAnsCXNscC_iZkTq7KdRQqz_XJ_VmNKToZK3672zHS7lP0bHynIX3e8_N56',
    host: {
      name: 'Ali',
      rating: 4.9,
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAkrxmqJ-k2TrDkgaoyN0KgCOTmQ68_u0nk_3Holpe2BDZEt3tIV1vhEuV2nEpaAos_uII_DstknfBjVhyHW5fve9ZNXhjnp7Og1P-y9LtWVLALOviKLt2oc0j8ZYn1azn05SkzSUybY-2WOGwtYudArOMXtaOX4AnxGHQoMz8nv4QEtLKSh3hhFunnfTtYMFUT403t0P9S8NWuHw83zoTa8_AArA-wm7JwA5KBc6YM14bU3t9Je3Ixb2Kk5rWfhcnH8FcDaxR03Toc',
    },
    spotsLeft: '3 spots left',
  };

  const experiences: Experience[] = [
    {
      id: '1',
      title: 'Traditional Cooking Class',
      price: '$45/person',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuC2RbxCGP_B3UUoMKsL29plJLCbWrg2gCq4LiPZyNeBHeYN4GQL1aOFm8Ecthxci3Af3FAWJ05jlTneZWOv_TCg0SX9l2X6MEwRJyKLzjNashny7Iyj_XHcAmQlb4G9B0d3sQc1Z7ai1JaFQe5pJbUA4uS0t25DhzfSsQtrV6bl82ntOWfBu-wwjFaIR3eHe-XMxV71LCx0rhsMNex3pHUaX7RwJjI0bmMzQiXnQevdlG_0Xa2d-sgwvQ9e676ud-EWc7VQ0d9S3sKz',
      host: {
        name: 'Maria',
        rating: 4.8,
        image:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuCdwbwomDzgrXNQLCikoHtIhL4xV1ekHlis6nWRvJrsb9hiOGAE0ITJwlqgayACJyUMcANiNy-0s40l6lN6HF3uC4yg6a8nWLCteD_Smuq8wtDGp2v4teEflsIkD7TAqblVypmpJY-bPA03EiEPpoxvxynARbQHRLoViwHe-LuHKvqs_5s-pVL6l0EpwItexVU33zqqErwVXN4iL869kH8KLNJqnHByk3PicwCbiDKyPYigGUmvGbq5nRo4FI2oq8uhA1cv3hM0e9Op',
      },
      tags: ['Sustainable', 'Highly Rated'],
    },
    {
      id: '2',
      title: 'Sunset Kayaking',
      price: '$60/person',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBMswfh3-onxtIYrfsc9Sp6-8MWqZg3Jy4RPUDb_f1qTtYWuHaVk_MBnO4fVEwmlUJkQDiEGt4BIdhE2oSos7plI_YaNfydYn_3cprq3BGxJdtvshd8ESNW8aWcGVGJ0yD2sccaWqMXg7byvddt_sZmJ7GnU8O1XCzN-o13d9i6TkxGgnrPAQtvex8A92qjn7-BCpMwk1c8ofTVCpoMDwGnRs8Usq4_0ixtFL7K6amdVlnEB6gVVkucG9_qL2hZgUKlOMTOxWlKWudb',
      host: {
        name: 'Leo',
        rating: 4.7,
        image:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuDaoArQS9AbGYMv4Q5HSsA6reRrSlY8u_D9Y1_xKGMUQr51JwO6cFUVL1jDGdn8BmbJqU2QwZTWhZwrmVTZOJHFnEWU3r-vk_0FJsZ5BA4QZjet76Fhr76iwXLqaRsC52gzKCPA728d09qG6TK_YxGkRywc6uJEa-ex8ZOpmVbZIFCUTenrECIMLHhZXmRv7nC7mEflw7TJo-aZASAnASgFBYjaKpJLAwdRznuekiDdGuATH0noMADWlKi0aBnyXRWWpl0sDdDNmcEu',
      },
      tags: ['Group Discount'],
    },
    {
      id: '3',
      title: 'Historical City Walk',
      price: '$35/person',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCCqjxxSnQr6nPkkf_DJo8IAEVjldoy1OAPucemNJjnIcprHCumN1MyoYQAuGhelxYqCkMndO9HyNNiei6rEOsJowaJJPnX4xnSZzrTjfYUALkmwfp5T0a2yNAdMsqFKgopYL47E1qL_2lqKRIoPPB4YXNq1Wvi_Z-L7URlzIUtM4zJvum-8RbyDfiUKaAsKsX12PxRDadgwEsBk0ub6HoyQQoxtum4zHrRH6WBvZMvEniJLHN-mgMWX5GOWMuTByLgs7ywOac-ZKrx',
      host: {
        name: 'Sara',
        rating: 4.9,
        image:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuBezMld1p0KcRdxhBsqNSNWXsn2yBEnlc5QohbipjlY7uenTNeFrqa5nFZ8qoagYy1Nz87bvGek1LOkmotbJoVmCluwZkFciTaIiq8pmYrcOf3fs8wfAWT7hUTD_5PTKmNfUCPeeg7J_vJA_0vaP4_k-9PuTpV1EgmBFJzgbF6tUaltuXyWJJue1sKmjAdNwCYAfSyaNtyABsn3D3usDbp-U42Q-NbfaaRGR0UOJp_HX_NhMQprQHHm4g1kk-Ur5X2vQc1HJ6fvGXhB',
      },
      tags: ['Cultural'],
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.pageContent}
      >
        <View style={styles.header}>
          <View style={styles.headerSpacer} />
          <Text style={styles.title}>Experiences</Text>
          <View style={styles.headerSpacer} />
        </View>

        <View style={styles.searchRow}>
          <View style={styles.searchContainer}>
            <MaterialCommunityIcons name="magnify" size={18} color="#9CA3AF" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search experiences"
              placeholderTextColor="#6B7280"
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>
          <Pressable style={styles.filterButton}>
            <MaterialCommunityIcons name="tune" size={22} color="#9CA3AF" />
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContent}
          style={styles.categoriesScroll}
        >
          {categories.map((category) => (
            <Pressable
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category && styles.categoryButtonActive,
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category && styles.categoryTextActive,
                ]}
              >
                {category}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.featuredContainer}>
          <Image source={{ uri: featuredExperience.image }} style={styles.featuredImage} />
          <LinearGradient
            colors={['transparent', 'rgba(0, 0, 0, 0.82)']}
            style={styles.featuredOverlay}
          />

          <View style={styles.featuredContent}>
            <Text style={styles.featuredPrice}>{featuredExperience.price}</Text>
            <Text style={styles.featuredTitle}>{featuredExperience.title}</Text>

            <View style={styles.featuredBottom}>
              <View style={styles.featuredHost}>
                <Image source={{ uri: featuredExperience.host.image }} style={styles.featuredHostImage} />
                <View>
                  <Text style={styles.featuredHostName}>{featuredExperience.host.name}</Text>
                  <Text style={styles.featuredHostRating}>{featuredExperience.host.rating} ★</Text>
                </View>
              </View>

              <View style={styles.featuredRight}>
                <Text style={styles.spotsText}>{featuredExperience.spotsLeft}</Text>
                <Pressable style={styles.joinFeaturedButton}>
                  <Text style={styles.joinFeaturedButtonText}>Join</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.listSection}>
          {experiences.map((item) => (
            <Pressable key={item.id} style={styles.cardContainer}>
              <Image source={{ uri: item.image }} style={styles.cardImage} />
              <LinearGradient
                colors={['transparent', 'rgba(0, 0, 0, 0.68)']}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={styles.cardOverlay}
              />

              <View style={styles.cardContent}>
                <View style={styles.titleBadge}>
                  <Text style={styles.titleBadgeText}>{item.title}</Text>
                </View>

                <View style={styles.cardBottom}>
                  <View style={styles.hostSection}>
                    <Image source={{ uri: item.host.image }} style={styles.hostImage} />
                    <View>
                      <Text style={styles.hostName}>{item.host.name}</Text>
                      <Text style={styles.hostRating}>{item.host.rating} ★</Text>
                    </View>
                    <View style={styles.tags}>
                      {item.tags.map((tag) => (
                        <View key={tag} style={styles.tag}>
                          <Text style={styles.tagText}>{tag}</Text>
                        </View>
                      ))}
                    </View>
                  </View>

                  <Pressable style={styles.joinButton}>
                    <Text style={styles.joinButtonText}>Join</Text>
                  </Pressable>
                </View>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <Pressable style={styles.floatingAddButton} onPress={() => router.push('/create-experience')}>
        <MaterialCommunityIcons name="plus" size={22} color="#151F00" />
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F102F',
  },
  pageContent: {
    paddingTop: 22,
    paddingBottom: 148,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    color: '#E1E0FF',
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  headerSpacer: {
    width: 44,
    height: 44,
  },
  floatingAddButton: {
    position: 'absolute',
    right: 20,
    bottom: 92,
    width: 44,
    height: 44,
    borderRadius: 999,
    backgroundColor: '#C4FF0E',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#C4FF0E',
    shadowOpacity: 0.28,
    shadowRadius: 14,
    elevation: 8,
  },
  searchRow: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1F2937',
    borderRadius: 16,
    paddingHorizontal: 12,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    color: '#E1E0FF',
    fontSize: 13,
    paddingVertical: 13,
  },
  filterButton: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: '#1F2937',
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoriesScroll: {
    marginBottom: 14,
  },
  categoriesContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#434933',
  },
  categoryButtonActive: {
    backgroundColor: '#C4FF0E',
  },
  categoryText: {
    color: '#9CA3AF',
    fontSize: 12,
    fontWeight: '500',
  },
  categoryTextActive: {
    color: '#151F00',
  },
  featuredContainer: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 24,
    overflow: 'hidden',
    height: 240,
  },
  featuredImage: {
    width: '100%',
    height: '100%',
  },
  featuredOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  featuredContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
  },
  featuredPrice: {
    color: '#E1E0FF',
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 4,
  },
  featuredTitle: {
    color: '#E1E0FF',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
  },
  featuredBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  featuredHost: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  featuredHostImage: {
    width: 32,
    height: 32,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#434933',
  },
  featuredHostName: {
    color: '#E1E0FF',
    fontSize: 12,
    fontWeight: '600',
  },
  featuredHostRating: {
    color: '#C3CAAD',
    fontSize: 10,
  },
  featuredRight: {
    alignItems: 'flex-end',
    gap: 8,
  },
  spotsText: {
    color: '#C4FF0E',
    fontSize: 11,
    fontWeight: '600',
  },
  joinFeaturedButton: {
    backgroundColor: '#C4FF0E',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
  },
  joinFeaturedButtonText: {
    color: '#0F102F',
    fontSize: 12,
    fontWeight: '700',
  },
  listSection: {
    paddingHorizontal: 16,
    gap: 12,
  },
  cardContainer: {
    height: 180,
    borderRadius: 24,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  cardOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  cardContent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    padding: 12,
    justifyContent: 'space-between',
  },
  titleBadge: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  titleBadgeText: {
    color: '#E1E0FF',
    fontSize: 12,
    fontWeight: '600',
  },
  cardBottom: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  hostSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  hostImage: {
    width: 28,
    height: 28,
    borderRadius: 999,
  },
  hostName: {
    color: '#E1E0FF',
    fontSize: 11,
    fontWeight: '600',
  },
  hostRating: {
    color: '#C3CAAD',
    fontSize: 9,
  },
  tags: {
    flex: 1,
    flexDirection: 'row',
    gap: 6,
  },
  tag: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  tagText: {
    color: '#E1E0FF',
    fontSize: 9,
    fontWeight: '500',
  },
  joinButton: {
    backgroundColor: '#C4FF0E',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  joinButtonText: {
    color: '#0F102F',
    fontSize: 11,
    fontWeight: '700',
  },
});
