
import React, { useState, useMemo, useEffect } from 'react';
import { Camera, MapPin, User, Sparkles, Filter, ChevronRight, X, ChevronLeft } from 'lucide-react';

interface GalleryItem {
  id: number;
  image: string;
  title: string;
  location: string;
  guestName: string;
  // Fix: Added 'Wildlife' and 'Landscapes' to support all items in GALLERY_ITEMS
  category: 'Nature' | 'Cultural' | 'Beach' | 'Adventure' | 'Wildlife' | 'Landscapes';
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 10,
    image: '/img/Gallery (10).png',
    title: 'Majestic Tusker',
    location: 'Yala National Park',
    guestName: 'Emma Richardson',
    category: 'Wildlife'
  },
  {
    id: 11,
    image: '/img/Gallery (11).png',
    title: 'Morning Glory',
    location: 'Sigiriya Rock',
    guestName: 'David Chen',
    category: 'Landscapes'
  },
  {
    id: 12,
    image: '/img/Gallery (12).png',
    title: 'Tea Estate Serenity',
    location: 'Nuwara Eliya',
    guestName: 'Sarah Jenkins',
    category: 'Landscapes'
  },
  {
    id: 13,
    image: '/img/Gallery (13).png',
    title: 'Surfers Paradise',
    location: 'Mirissa Beach',
    guestName: 'Marco Polo',
    category: 'Beach'
  },
  {
    id: 14,
    image: '/img/Gallery (14).png',
    title: 'Spiritual Peace',
    location: 'Kandy Temple',
    guestName: 'Aria Rossi',
    category: 'Cultural'
  },
  {
    id: 15,
    image: '/img/Gallery (15).png',
    title: 'Stilt Fishing Heritage',
    location: 'Koggala Coast',
    guestName: 'James Wilson',
    category: 'Cultural'
  },
  {
    id: 16,
    image: '/img/Gallery (16).png',
    title: 'Wild Leopard Sighting',
    location: 'Wilpattu Park',
    guestName: 'Elena Gilbert',
    category: 'Wildlife'
  },
  {
    id: 17,
    image: '/img/Gallery (17).png',
    title: 'The Blue Train Journey',
    location: 'Ella to Kandy',
    guestName: 'Tyler Lock',
    category: 'Adventure'
  },
  {
    id: 18,
    image: '/img/Gallery (18).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
  {
    id: 19,
    image: '/img/Gallery (19).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
  {
    id: 20,
    image: '/img/Gallery (20).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
  {
    id: 21,
    image: '/img/Gallery (21).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
    {
    id: 22,
    image: '/img/Gallery (22).png',
    title: 'Majestic Tusker',
    location: 'Yala National Park',
    guestName: 'Emma Richardson',
    category: 'Wildlife'
  },
  {
    id: 23,
    image: '/img/Gallery (23).png',
    title: 'Morning Glory',
    location: 'Sigiriya Rock',
    guestName: 'David Chen',
    category: 'Landscapes'
  },
  {
    id: 24,
    image: '/img/Gallery (24).png',
    title: 'Tea Estate Serenity',
    location: 'Nuwara Eliya',
    guestName: 'Sarah Jenkins',
    category: 'Landscapes'
  },
  {
    id: 25,
    image: '/img/Gallery (25).png',
    title: 'Surfers Paradise',
    location: 'Mirissa Beach',
    guestName: 'Marco Polo',
    category: 'Beach'
  },
  {
    id: 26,
    image: '/img/Gallery (26).png',
    title: 'Spiritual Peace',
    location: 'Kandy Temple',
    guestName: 'Aria Rossi',
    category: 'Cultural'
  },
  {
    id: 27,
    image: '/img/Gallery (27).png',
    title: 'Stilt Fishing Heritage',
    location: 'Koggala Coast',
    guestName: 'James Wilson',
    category: 'Cultural'
  },
  {
    id: 28,
    image: '/img/Gallery (28).png',
    title: 'Wild Leopard Sighting',
    location: 'Wilpattu Park',
    guestName: 'Elena Gilbert',
    category: 'Wildlife'
  },
  {
    id: 29,
    image: '/img/Gallery (29).png',
    title: 'The Blue Train Journey',
    location: 'Ella to Kandy',
    guestName: 'Tyler Lock',
    category: 'Adventure'
  },
  {
    id: 30,
    image: '/img/Gallery (30).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
  {
    id: 31,
    image: '/img/Gallery (31).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
  {
    id: 32,
    image: '/img/Gallery (32).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
  {
    id: 33,
    image: '/img/Gallery (33).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
    {
    id: 34,
    image: '/img/Gallery (34).png',
    title: 'Majestic Tusker',
    location: 'Yala National Park',
    guestName: 'Emma Richardson',
    category: 'Wildlife'
  },
  {
    id: 35,
    image: '/img/Gallery (35).png',
    title: 'Morning Glory',
    location: 'Sigiriya Rock',
    guestName: 'David Chen',
    category: 'Landscapes'
  },
  {
    id: 36,
    image: '/img/Gallery (36).png',
    title: 'Tea Estate Serenity',
    location: 'Nuwara Eliya',
    guestName: 'Sarah Jenkins',
    category: 'Landscapes'
  },
  {
    id: 37,
    image: '/img/Gallery (37).png',
    title: 'Surfers Paradise',
    location: 'Mirissa Beach',
    guestName: 'Marco Polo',
    category: 'Beach'
  },
  {
    id: 38,
    image: '/img/Gallery (38).png',
    title: 'Spiritual Peace',
    location: 'Kandy Temple',
    guestName: 'Aria Rossi',
    category: 'Cultural'
  },
  {
    id: 39,
    image: '/img/Gallery (39).png',
    title: 'Stilt Fishing Heritage',
    location: 'Koggala Coast',
    guestName: 'James Wilson',
    category: 'Cultural'
  },
  {
    id: 40,
    image: '/img/Gallery (40).png',
    title: 'Wild Leopard Sighting',
    location: 'Wilpattu Park',
    guestName: 'Elena Gilbert',
    category: 'Wildlife'
  },
  {
    id: 41,
    image: '/img/Gallery (41).png',
    title: 'The Blue Train Journey',
    location: 'Ella to Kandy',
    guestName: 'Tyler Lock',
    category: 'Adventure'
  },
  {
    id: 42,
    image: '/img/Gallery (42).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
  {
    id: 43,
    image: '/img/Gallery (43).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
  {
    id: 44,
    image: '/img/Gallery (44).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
  {
    id: 45,
    image: '/img/Gallery (45).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
    {
    id: 46,
    image: '/img/Gallery (46).png',
    title: 'Majestic Tusker',
    location: 'Yala National Park',
    guestName: 'Emma Richardson',
    category: 'Wildlife'
  },
  {
    id: 47,
    image: '/img/Gallery (47).png',
    title: 'Morning Glory',
    location: 'Sigiriya Rock',
    guestName: 'David Chen',
    category: 'Landscapes'
  },
  {
    id: 48,
    image: '/img/Gallery (48).png',
    title: 'Tea Estate Serenity',
    location: 'Nuwara Eliya',
    guestName: 'Sarah Jenkins',
    category: 'Landscapes'
  },
  {
    id: 49,
    image: '/img/Gallery (49).png',
    title: 'Surfers Paradise',
    location: 'Mirissa Beach',
    guestName: 'Marco Polo',
    category: 'Beach'
  },
  {
    id: 50,
    image: '/img/Gallery (50).png',
    title: 'Spiritual Peace',
    location: 'Kandy Temple',
    guestName: 'Aria Rossi',
    category: 'Cultural'
  },
  {
    id: 51,
    image: '/img/Gallery (51).png',
    title: 'Stilt Fishing Heritage',
    location: 'Koggala Coast',
    guestName: 'James Wilson',
    category: 'Cultural'
  },
  {
    id: 52,
    image: '/img/Gallery (52).png',
    title: 'Wild Leopard Sighting',
    location: 'Wilpattu Park',
    guestName: 'Elena Gilbert',
    category: 'Wildlife'
  },
  {
    id: 53,
    image: '/img/Gallery (53).png',
    title: 'The Blue Train Journey',
    location: 'Ella to Kandy',
    guestName: 'Tyler Lock',
    category: 'Adventure'
  },
  {
    id: 54,
    image: '/img/Gallery (54).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
  {
    id: 55,
    image: '/img/Gallery (55).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
  {
    id: 56,
    image: '/img/Gallery (56).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
  {
    id: 57,
    image: '/img/Gallery (57).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
    {
    id: 58,
    image: '/img/Gallery (58).png',
    title: 'Majestic Tusker',
    location: 'Yala National Park',
    guestName: 'Emma Richardson',
    category: 'Wildlife'
  },
  {
    id: 59,
    image: '/img/Gallery (59).png',
    title: 'Morning Glory',
    location: 'Sigiriya Rock',
    guestName: 'David Chen',
    category: 'Landscapes'
  },
  {
    id: 60,
    image: '/img/Gallery (60).png',
    title: 'Tea Estate Serenity',
    location: 'Nuwara Eliya',
    guestName: 'Sarah Jenkins',
    category: 'Landscapes'
  },
  {
    id: 61,
    image: '/img/Gallery (61).png',
    title: 'Surfers Paradise',
    location: 'Mirissa Beach',
    guestName: 'Marco Polo',
    category: 'Beach'
  },
  {
    id: 62,
    image: '/img/Gallery (62).png',
    title: 'Spiritual Peace',
    location: 'Kandy Temple',
    guestName: 'Aria Rossi',
    category: 'Cultural'
  },
  {
    id: 63,
    image: '/img/Gallery (63).png',
    title: 'Stilt Fishing Heritage',
    location: 'Koggala Coast',
    guestName: 'James Wilson',
    category: 'Cultural'
  },
  {
    id: 64,
    image: '/img/Gallery (64).png',
    title: 'Wild Leopard Sighting',
    location: 'Wilpattu Park',
    guestName: 'Elena Gilbert',
    category: 'Wildlife'
  },
  {
    id: 65,
    image: '/img/Gallery (65).png',
    title: 'The Blue Train Journey',
    location: 'Ella to Kandy',
    guestName: 'Tyler Lock',
    category: 'Adventure'
  },
  {
    id: 66,
    image: '/img/Gallery (66).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
  {
    id: 67,
    image: '/img/Gallery (67).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
  {
    id: 68,
    image: '/img/Gallery (68).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
  {
    id: 69,
    image: '/img/Gallery (69).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
    {
    id: 70,
    image: '/img/Gallery (70).png',
    title: 'Majestic Tusker',
    location: 'Yala National Park',
    guestName: 'Emma Richardson',
    category: 'Wildlife'
  },
  {
    id: 71,
    image: '/img/Gallery (71).png',
    title: 'Morning Glory',
    location: 'Sigiriya Rock',
    guestName: 'David Chen',
    category: 'Landscapes'
  },
  {
    id: 72,
    image: '/img/Gallery (72).png',
    title: 'Tea Estate Serenity',
    location: 'Nuwara Eliya',
    guestName: 'Sarah Jenkins',
    category: 'Landscapes'
  },
  {
    id: 73,
    image: '/img/Gallery (73).png',
    title: 'Surfers Paradise',
    location: 'Mirissa Beach',
    guestName: 'Marco Polo',
    category: 'Beach'
  },
  {
    id: 74,
    image: '/img/Gallery (74).png',
    title: 'Spiritual Peace',
    location: 'Kandy Temple',
    guestName: 'Aria Rossi',
    category: 'Cultural'
  },
  {
    id: 75,
    image: '/img/Gallery (75).png',
    title: 'Stilt Fishing Heritage',
    location: 'Koggala Coast',
    guestName: 'James Wilson',
    category: 'Cultural'
  },
  {
    id: 76,
    image: '/img/Gallery (76).png',
    title: 'Wild Leopard Sighting',
    location: 'Wilpattu Park',
    guestName: 'Elena Gilbert',
    category: 'Wildlife'
  },
  {
    id: 77,
    image: '/img/Gallery (77).png',
    title: 'The Blue Train Journey',
    location: 'Ella to Kandy',
    guestName: 'Tyler Lock',
    category: 'Adventure'
  },
  {
    id: 78,
    image: '/img/Gallery (78).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
  {
    id: 79,
    image: '/img/Gallery (79).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
  {
    id: 80,
    image: '/img/Gallery (80).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
  {
    id: 81,
    image: '/img/Gallery (81).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
    {
    id: 82,
    image: '/img/Gallery (82).png',
    title: 'Majestic Tusker',
    location: 'Yala National Park',
    guestName: 'Emma Richardson',
    category: 'Wildlife'
  },
  {
    id: 83,
    image: '/img/Gallery (83).png',
    title: 'Morning Glory',
    location: 'Sigiriya Rock',
    guestName: 'David Chen',
    category: 'Landscapes'
  },
  {
    id: 84,
    image: '/img/Gallery (84).png',
    title: 'Tea Estate Serenity',
    location: 'Nuwara Eliya',
    guestName: 'Sarah Jenkins',
    category: 'Landscapes'
  },
  {
    id: 85,
    image: '/img/Gallery (85).png',
    title: 'Surfers Paradise',
    location: 'Mirissa Beach',
    guestName: 'Marco Polo',
    category: 'Beach'
  },
  {
    id: 86,
    image: '/img/Gallery (86).png',
    title: 'Spiritual Peace',
    location: 'Kandy Temple',
    guestName: 'Aria Rossi',
    category: 'Cultural'
  },
  {
    id: 87,
    image: '/img/Gallery (87).png',
    title: 'Stilt Fishing Heritage',
    location: 'Koggala Coast',
    guestName: 'James Wilson',
    category: 'Cultural'
  },
  {
    id: 88,
    image: '/img/Gallery (88).png',
    title: 'Wild Leopard Sighting',
    location: 'Wilpattu Park',
    guestName: 'Elena Gilbert',
    category: 'Wildlife'
  },
  {
    id: 89,
    image: '/img/Gallery (89).png',
    title: 'The Blue Train Journey',
    location: 'Ella to Kandy',
    guestName: 'Tyler Lock',
    category: 'Adventure'
  },
  {
    id: 90,
    image: '/img/Gallery (90).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
  {
    id: 91,
    image: '/img/Gallery (91).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
  {
    id: 92,
    image: '/img/Gallery (92).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
  {
    id: 93,
    image: '/img/Gallery (93).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
    {
    id: 94,
    image: '/img/Gallery (94).png',
    title: 'Majestic Tusker',
    location: 'Yala National Park',
    guestName: 'Emma Richardson',
    category: 'Wildlife'
  },
  {
    id: 95,
    image: '/img/Gallery (95).png',
    title: 'Morning Glory',
    location: 'Sigiriya Rock',
    guestName: 'David Chen',
    category: 'Landscapes'
  },
  {
    id: 96,
    image: '/img/Gallery (96).png',
    title: 'Tea Estate Serenity',
    location: 'Nuwara Eliya',
    guestName: 'Sarah Jenkins',
    category: 'Landscapes'
  },
  {
    id: 97,
    image: '/img/Gallery (97).png',
    title: 'Surfers Paradise',
    location: 'Mirissa Beach',
    guestName: 'Marco Polo',
    category: 'Beach'
  },
  {
    id: 98,
    image: '/img/Gallery (98).png',
    title: 'Spiritual Peace',
    location: 'Kandy Temple',
    guestName: 'Aria Rossi',
    category: 'Cultural'
  },
  {
    id: 99,
    image: '/img/Gallery (99).png',
    title: 'Stilt Fishing Heritage',
    location: 'Koggala Coast',
    guestName: 'James Wilson',
    category: 'Cultural'
  },
  {
    id: 100,
    image: '/img/Gallery (100).png',
    title: 'Wild Leopard Sighting',
    location: 'Wilpattu Park',
    guestName: 'Elena Gilbert',
    category: 'Wildlife'
  },
  {
    id: 101,
    image: '/img/Gallery (101).png',
    title: 'The Blue Train Journey',
    location: 'Ella to Kandy',
    guestName: 'Tyler Lock',
    category: 'Adventure'
  },
  {
    id: 102,
    image: '/img/Gallery (102).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
  {
    id: 103,
    image: '/img/Gallery (103).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
  {
    id: 104,
    image: '/img/Gallery (104).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
  {
    id: 105,
    image: '/img/Gallery (105).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
    {
    id: 106,
    image: '/img/Gallery (106).png',
    title: 'Majestic Tusker',
    location: 'Yala National Park',
    guestName: 'Emma Richardson',
    category: 'Wildlife'
  },
  {
    id: 107,
    image: '/img/Gallery (107).png',
    title: 'Morning Glory',
    location: 'Sigiriya Rock',
    guestName: 'David Chen',
    category: 'Landscapes'
  },
  {
    id: 108,
    image: '/img/Gallery (108).png',
    title: 'Tea Estate Serenity',
    location: 'Nuwara Eliya',
    guestName: 'Sarah Jenkins',
    category: 'Landscapes'
  },
  {
    id: 109,
    image: '/img/Gallery (109).png',
    title: 'Surfers Paradise',
    location: 'Mirissa Beach',
    guestName: 'Marco Polo',
    category: 'Beach'
  },
  {
    id: 110,
    image: '/img/Gallery (110).png',
    title: 'Spiritual Peace',
    location: 'Kandy Temple',
    guestName: 'Aria Rossi',
    category: 'Cultural'
  },
  {
    id: 111,
    image: '/img/Gallery (111).png',
    title: 'Stilt Fishing Heritage',
    location: 'Koggala Coast',
    guestName: 'James Wilson',
    category: 'Cultural'
  },
  {
    id: 112,
    image: '/img/Gallery (112).png',
    title: 'Wild Leopard Sighting',
    location: 'Wilpattu Park',
    guestName: 'Elena Gilbert',
    category: 'Wildlife'
  },
  {
    id: 113,
    image: '/img/Gallery (113).png',
    title: 'The Blue Train Journey',
    location: 'Ella to Kandy',
    guestName: 'Tyler Lock',
    category: 'Adventure'
  },
  {
    id: 114,
    image: '/img/Gallery (114).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
  {
    id: 115,
    image: '/img/Gallery (115).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
  {
    id: 116,
    image: '/img/Gallery (116).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
  {
    id: 117,
    image: '/img/Gallery (117).png',
    title: 'Ancient Fortress Path',
    location: 'Sigiriya Entrance',
    guestName: 'Naomi Scott',
    category: 'Adventure'
  },
    {
    id: 118,
    image: '/img/Gallery (118).png',
    title: 'Majestic Tusker',
    location: 'Yala National Park',
    guestName: 'Emma Richardson',
    category: 'Wildlife'
  },
  {
    id: 119,
    image: '/img/Gallery (119).png',
    title: 'Morning Glory',
    location: 'Sigiriya Rock',
    guestName: 'David Chen',
    category: 'Landscapes'
  },
  {
    id: 120,
    image: '/img/Gallery (120).png',
    title: 'Tea Estate Serenity',
    location: 'Nuwara Eliya',
    guestName: 'Sarah Jenkins',
    category: 'Landscapes'
  },
  {
    id: 121,
    image: '/img/Gallery (121).png',
    title: 'Surfers Paradise',
    location: 'Mirissa Beach',
    guestName: 'Marco Polo',
    category: 'Beach'
  },
  {
    id: 122,
    image: '/img/Gallery (122).png',
    title: 'Spiritual Peace',
    location: 'Kandy Temple',
    guestName: 'Aria Rossi',
    category: 'Cultural'
  },
  {
    id: 123,
    image: '/img/Gallery (123).png',
    title: 'Stilt Fishing Heritage',
    location: 'Koggala Coast',
    guestName: 'James Wilson',
    category: 'Cultural'
  },
  {
    id: 124,
    image: '/img/Gallery (124).png',
    title: 'Wild Leopard Sighting',
    location: 'Wilpattu Park',
    guestName: 'Elena Gilbert',
    category: 'Wildlife'
  },
  {
    id: 125,
    image: '/img/Gallery (125).png',
    title: 'Wild Leopard Sighting',
    location: 'Wilpattu Park',
    guestName: 'Elena Gilbert',
    category: 'Wildlife'
  },
  {
    id: 126,
    image: '/img/Gallery (126).png',
    title: 'The Blue Train Journey',
    location: 'Ella to Kandy',
    guestName: 'Tyler Lock',
    category: 'Adventure'
  }
  
];

const Gallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedItemIndex, setSelectedItemIndex] = useState<number | null>(null);
  
  // Fix: Added 'Wildlife' and 'Landscapes' to filter options
  const categories = ['All', 'Nature', 'Cultural', 'Beach', 'Adventure', 'Wildlife', 'Landscapes'];

  const filteredItems = useMemo(() => {
    return activeFilter === 'All' 
      ? GALLERY_ITEMS 
      : GALLERY_ITEMS.filter(item => item.category === activeFilter);
  }, [activeFilter]);

  const openLightbox = (index: number) => {
    setSelectedItemIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedItemIndex(null);
    document.body.style.overflow = 'auto';
  };

  const navigateLightbox = (direction: 'next' | 'prev') => {
    if (selectedItemIndex === null) return;
    let nextIndex = direction === 'next' ? selectedItemIndex + 1 : selectedItemIndex - 1;
    if (nextIndex >= filteredItems.length) nextIndex = 0;
    if (nextIndex < 0) nextIndex = filteredItems.length - 1;
    setSelectedItemIndex(nextIndex);
  };

  // Handle keyboard events for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedItemIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') navigateLightbox('next');
      if (e.key === 'ArrowLeft') navigateLightbox('prev');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItemIndex]);

  return (
	<div className="relative min-h-screen pt-32 pb-24">
      {/* Background Blue Shade - Top Right Corner */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-[1000px] h-[800px] -translate-y-1/4 translate-x-1">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-blue-400/50 to-transparent rounded-full blur-2xl opacity-80"></div>
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-200/40 to-blue-400/50 rounded-full blur-3xl"></div>
        </div>
      </div>
    
      <div className="container mx-auto px-4 md:px-6">
        {/* Header Section */}
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <div className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-2xl mb-6 text-blue-600 animate-bounce">
            <Camera size={32} />
          </div>
          <span className="text-blue-600 font-black uppercase tracking-[0.3em] text-sm block mb-4">Traveler Chronicles</span>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 font-playfair mb-8 leading-tight">
            Through The <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Lens of Our Guests</span>
          </h1>
          <p className="text-xl text-slate-500 font-medium leading-relaxed">
            Every traveler sees Sri Lanka differently. Explore the island's raw beauty, ancient traditions, and vibrant wildlife through the photographs shared by our global family of adventurers.
          </p>
        </div>

        {/* Filter Section */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-16">
          <div className="flex items-center gap-3 bg-white px-6 py-2 rounded-2xl shadow-sm border border-slate-100">
            <Filter size={18} className="text-blue-600" />
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Filter By:</span>
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-6 py-3 rounded-2xl text-sm font-black transition-all border uppercase tracking-widest ${
                activeFilter === cat
                  ? 'bg-blue-600 border-blue-600 text-white shadow-xl shadow-blue-500/30'
                  : 'bg-white border-slate-100 text-slate-500 hover:border-blue-200 hover:text-blue-600 shadow-sm'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <div 
              key={item.id} 
              onClick={() => openLightbox(index)}
              className="group relative h-[200px] overflow-hidden rounded-[2.5rem] bg-slate-200 shadow-sm hover:shadow-2xl transition-all duration-500 cursor-zoom-in"
            >
              <img 
                src={item.image} 
                alt={item.title} 
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10">
                <div className="flex items-center gap-3 mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="bg-blue-600 p-2 rounded-xl">
                    <Sparkles className="h-5 w-5 text-white" />
                  </div>
                  <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest">
                    {item.category}
                  </span>
                </div>
                
                <h3 className="text-3xl font-black text-white mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  {item.title}
                </h3>
                
                <div className="flex flex-col gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-150">
                  <div className="flex items-center gap-2 text-blue-400">
                    <MapPin size={16} />
                    <span className="text-sm font-bold">{item.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <User size={16} />
                    <span className="text-sm font-medium">Photo by {item.guestName}</span>
                  </div>
                </div>
              </div>

              {/* Tag in corner */}
              <div className="absolute top-6 right-6 p-2.5 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera size={20} />
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox / Zoom Modal */}
        {selectedItemIndex !== null && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-300">
            <div className="absolute inset-0 bg-slate-900/95 backdrop-blur-xl" onClick={closeLightbox}></div>
            
            <div className="relative z-10 w-full max-w-6xl flex flex-col items-center">
              <button 
                onClick={closeLightbox}
                className="absolute -top-12 right-0 md:top-0 md:-right-16 text-white/50 hover:text-white transition-colors"
                aria-label="Close"
              >
                <X size={40} />
              </button>

              <div className="relative w-full aspect-video md:aspect-[14/5] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl bg-black">
                <img 
                  src={filteredItems[selectedItemIndex].image} 
                  alt={filteredItems[selectedItemIndex].title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
                
                {/* Desktop Nav Arrows (Hidden on Mobile) */}
                <button 
                  onClick={() => navigateLightbox('prev')}
                  className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/10 backdrop-blur-md text-white items-center justify-center hover:bg-white/20 transition-all border border-white/20 shadow-xl"
                >
                  <ChevronLeft size={32} />
                </button>
                <button 
                  onClick={() => navigateLightbox('next')}
                  className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/10 backdrop-blur-md text-white items-center justify-center hover:bg-white/20 transition-all border border-white/20 shadow-xl"
                >
                  <ChevronRight size={32} />
                </button>
              </div>

              {/* Mobile Nav Arrows (Visible only on Mobile, under the image) */}
              <div className="flex md:hidden gap-6 mt-6 z-20">
                <button 
                  onClick={() => navigateLightbox('prev')}
                  className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md text-white flex items-center justify-center border border-white/20 shadow-xl active:scale-95 transition-transform"
                >
                  <ChevronLeft size={32} />
                </button>
                <button 
                  onClick={() => navigateLightbox('next')}
                  className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md text-white flex items-center justify-center border border-white/20 shadow-xl active:scale-95 transition-transform"
                >
                  <ChevronRight size={32} />
                </button>
              </div>

              {/* Info Overlay in Lightbox */}
              <div className="mt-8 text-center text-white max-w-2xl">
                <div className="flex items-center justify-center gap-3 mb-2">
                  <span className="bg-blue-600 text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest">
                    {filteredItems[selectedItemIndex].category}
                  </span>
                  <div className="flex items-center gap-2 text-blue-400">
                    <MapPin size={18} />
                    <span className="font-bold">{filteredItems[selectedItemIndex].location}</span>
                  </div>
                </div>
                <h2 className="text-3xl md:text-5xl font-black font-playfair mb-3">{filteredItems[selectedItemIndex].title}</h2>
                <p className="text-slate-400 font-medium">Captured by <span className="text-white">{filteredItems[selectedItemIndex].guestName}</span></p>
              </div>
            </div>
          </div>
        )}

        {/* Submission CTA */}
        <div className="mt-24 bg-slate-900 rounded-[3rem] p-10 md:p-20 text-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-blue-600/5 transition-opacity duration-700 group-hover:opacity-100"></div>
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 font-playfair leading-tight">
              Share Your <span className="text-blue-500">Unforgettable</span> <br />
              Sandeep Tours Moments
            </h2>
            <p className="text-slate-400 text-lg md:text-xl mb-12 font-medium">
              Did you capture a breath-taking sunset or a hidden waterfall during your tour? Send us your best shots and get featured in our gallery!
            </p>
            <a 
			  href="https://mail.google.com/mail/?view=cm&fs=1&to=contact_sandeeptours@gmail.com&su=Photo Submission&body=Hello, please find my photo attached below."
			  className="px-10 py-5 bg-white hover:bg-slate-100 text-slate-900 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-3 mx-auto shadow-xl hover:scale-105 active:scale-95"
			  target="_blank"
			  rel="noopener noreferrer"
			>
			  Submit Your Photo <ChevronRight size={24} />
			</a>
          </div>
        </div>
      </div>
    </div>
	
  );
};

export default Gallery;
