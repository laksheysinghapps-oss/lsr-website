import React from 'react';
import { Project, Service, TeamMember, Insight, NavItem, BlogPost } from './types';
import { LineChart, PieChart, Shield, Globe, Landmark, TrendingUp, Search, Briefcase, BarChart3, Handshake, Store } from 'lucide-react';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Projects', path: '/projects' },
  { label: 'Maps', path: '/maps' },
  { label: 'Careers', path: '/careers' },
  { label: 'Contact', path: '/contact' },
  { label: 'Blogs', path: '/blog' },
];

export interface SectorMap {
  id: string;
  name: string;
  description: string;
  thumb: string;
  zoom: string;
  source: string;
}

// Map images are official DTCP/HUDA approved Sectoral Plans for the Gurugram-Manesar
// Urban Complex, sourced from tcpharyana.gov.in (Town & Country Planning Dept, Haryana)
// and branded with LSR Realty's own logo and contact details.
export const SECTOR_MAPS: SectorMap[] = [
  { id: 'gurgaon-manesar-master-plan', name: 'Gurgaon Manesar Master Plan 2031', description: 'The complete Gurgaon Manesar Master Plan 2031 for the Gurugram Manesar Urban Complex, showing all sectors, land use zones, transport corridors and the proposed metro route across the city.', thumb: '/images/sector-maps/gurgaon-manesar-master-plan-thumb.jpg', zoom: '/images/sector-maps/gurgaon-manesar-master-plan-zoom.jpg', source: 'Gurgaon Manesar Master Plan 2031, Gurugram Manesar Urban Complex' },
  { id: 'sector-4-7', name: 'Sector 4 & 7', description: 'Two integrated HUDA sectors offering plots, residential units and markets with access to Old Gurgaon.', thumb: '/images/sector-maps/sector-4-7-thumb.jpg', zoom: '/images/sector-maps/sector-4-7-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 4 & 7' },
  { id: 'sector-5', name: 'Sector 5', description: 'A centrally located HUDA sector with schools, parks and local markets, preferred for accessibility.', thumb: '/images/sector-maps/sector-5-thumb.jpg', zoom: '/images/sector-maps/sector-5-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 5' },
  { id: 'sector-7', name: 'Sector 7', description: 'A peaceful residential locality with strong community living near Old Gurgaon amenities.', thumb: '/images/sector-maps/sector-7-thumb.jpg', zoom: '/images/sector-maps/sector-7-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 7' },
  { id: 'sector-7-ext', name: 'Sector 7 Extension', description: 'An extension of Sector 7 with newer residential plots and growing social infrastructure.', thumb: '/images/sector-maps/sector-7-ext-thumb.jpg', zoom: '/images/sector-maps/sector-7-ext-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 7 Extension' },
  { id: 'sector-9', name: 'Sector 9', description: 'A calm, residential HUDA sector located near major schools and Old Gurgaon amenities.', thumb: '/images/sector-maps/sector-9-thumb.jpg', zoom: '/images/sector-maps/sector-9-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 9' },
  { id: 'sector-9a', name: 'Sector 9A', description: 'Offers peaceful living with fast access to Old Gurgaon, industrial hubs and NH 48.', thumb: '/images/sector-maps/sector-9a-thumb.jpg', zoom: '/images/sector-maps/sector-9a-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 9A' },
  { id: 'sector-10', name: 'Sector 10', description: 'A well planned residential sector offering affordable housing near key employment hubs.', thumb: '/images/sector-maps/sector-10-thumb.jpg', zoom: '/images/sector-maps/sector-10-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 10' },
  { id: 'sector-10a', name: 'Sector 10A', description: 'A balanced mix of plotted housing and markets with excellent connectivity to NH 48.', thumb: '/images/sector-maps/sector-10a-thumb.jpg', zoom: '/images/sector-maps/sector-10a-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 10A' },
  { id: 'sector-12a', name: 'Sector 12A', description: 'A centrally located residential pocket with strong access to MG Road and IFFCO Chowk.', thumb: '/images/sector-maps/sector-12a-thumb.jpg', zoom: '/images/sector-maps/sector-12a-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 12A' },
  { id: 'sector-14', name: 'Sector 14', description: 'One of Gurugram\'s prime HUDA localities offering parks, community centres and connectivity to Delhi.', thumb: '/images/sector-maps/sector-14-thumb.jpg', zoom: '/images/sector-maps/sector-14-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 14' },
  { id: 'sector-15-1', name: 'Sector 15 I', description: 'A premium plotted residential zone with wide roads close to NH 48 and Udyog Vihar.', thumb: '/images/sector-maps/sector-15-1-thumb.jpg', zoom: '/images/sector-maps/sector-15-1-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 15 I' },
  { id: 'sector-15-2', name: 'Sector 15 II', description: 'Known for independent homes and peaceful streets, ideal for families seeking accessibility.', thumb: '/images/sector-maps/sector-15-2-thumb.jpg', zoom: '/images/sector-maps/sector-15-2-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 15 II' },
  { id: 'sector-17', name: 'Sector 17', description: 'A commercial and logistics focused sector adjacent to NH 48 and Signature Towers.', thumb: '/images/sector-maps/sector-17-thumb.jpg', zoom: '/images/sector-maps/sector-17-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 17' },
  { id: 'sector-21', name: 'Sector 21', description: 'A strategic residential location with seamless access to Delhi, Udyog Vihar and Airport Road.', thumb: '/images/sector-maps/sector-21-thumb.jpg', zoom: '/images/sector-maps/sector-21-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 21' },
  { id: 'sector-22', name: 'Sector 22', description: 'A mixed use sector supporting commercial activity and residential pockets near Udyog Vihar.', thumb: '/images/sector-maps/sector-22-thumb.jpg', zoom: '/images/sector-maps/sector-22-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 22' },
  { id: 'sector-23', name: 'Sector 23', description: 'A well developed HUDA sector with parks and schools, close to Palam Vihar and Dwarka Expressway.', thumb: '/images/sector-maps/sector-23-thumb.jpg', zoom: '/images/sector-maps/sector-23-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 23' },
  { id: 'sector-23a', name: 'Sector 23A', description: 'A peaceful residential extension with easy access to the airport, Udyog Vihar and Delhi.', thumb: '/images/sector-maps/sector-23a-thumb.jpg', zoom: '/images/sector-maps/sector-23a-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 23A' },
  { id: 'sector-27-28', name: 'Sector 27 & 28', description: 'Premium DLF sectors with upscale housing, lush parks and excellent connectivity to Golf Course Road.', thumb: '/images/sector-maps/sector-27-28-thumb.jpg', zoom: '/images/sector-maps/sector-27-28-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 27 & 28' },
  { id: 'sector-31-new-colony', name: 'Sector 31 & New Colony', description: 'An established residential pocket combining HUDA plots and an older colony layout, with strong social infrastructure nearby.', thumb: '/images/sector-maps/sector-31-new-colony-thumb.jpg', zoom: '/images/sector-maps/sector-31-new-colony-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 31 & New Colony' },
  { id: 'sector-32-33-34', name: 'Sector 32, 33 & 34', description: 'A mixed institutional and residential zone, home to several reputed schools and colleges in Gurugram.', thumb: '/images/sector-maps/sector-32-33-34-thumb.jpg', zoom: '/images/sector-maps/sector-32-33-34-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 32, 33 & 34' },
  { id: 'sector-34', name: 'Sector 34', description: 'A developing residential and institutional sector close to Old Gurgaon\'s commercial and educational hubs.', thumb: '/images/sector-maps/sector-34-thumb.jpg', zoom: '/images/sector-maps/sector-34-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 34' },
  { id: 'sector-37-pace-city-2', name: 'Sector 37/Pace City II', description: 'An established industrial and commercial belt on NH 8 in Sector 37, known for warehousing, light manufacturing and corporate offices.', thumb: '/images/sector-maps/pace-city-2-thumb.jpg', zoom: '/images/sector-maps/pace-city-2-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 37, Pace City II' },
  { id: 'sector-38', name: 'Sector 38', description: 'Located near Medanta Hospital, offering quick access to Sohna Road and major healthcare facilities.', thumb: '/images/sector-maps/sector-38-thumb.jpg', zoom: '/images/sector-maps/sector-38-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 38' },
  { id: 'sector-39', name: 'Sector 39', description: 'A central residential pocket with strong connectivity to hospitals, schools and HUDA City Centre.', thumb: '/images/sector-maps/sector-39-thumb.jpg', zoom: '/images/sector-maps/sector-39-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 39' },
  { id: 'sector-40', name: 'Sector 40', description: 'A family friendly residential sector near HUDA Metro with parks and local markets.', thumb: '/images/sector-maps/sector-40-thumb.jpg', zoom: '/images/sector-maps/sector-40-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 40' },
  { id: 'sector-42', name: 'Sector 42', description: 'A luxury residential zone along Golf Course Road, home to upscale condominiums and villas.', thumb: '/images/sector-maps/sector-42-thumb.jpg', zoom: '/images/sector-maps/sector-42-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 42' },
  { id: 'sector-43', name: 'Sector 43', description: 'A quiet, posh neighbourhood offering builder floors near the Sector 53 to 54 Rapid Metro.', thumb: '/images/sector-maps/sector-43-thumb.jpg', zoom: '/images/sector-maps/sector-43-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 43' },
  { id: 'sector-44', name: 'Sector 44', description: 'A mixed commercial area with hotels and institutions, well connected to Sector 29 and HUDA Metro.', thumb: '/images/sector-maps/sector-44-thumb.jpg', zoom: '/images/sector-maps/sector-44-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 44' },
  { id: 'sector-45', name: 'Sector 45', description: 'A popular residential locality near Golf Course Extension Road with schools and community living.', thumb: '/images/sector-maps/sector-45-thumb.jpg', zoom: '/images/sector-maps/sector-45-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 45' },
  { id: 'sector-47', name: 'Sector 47', description: 'An upscale residential area near Sohna Road and Golf Course Extension Road, with strong schools, hospitals and malls nearby.', thumb: '/images/sector-maps/sector-47-thumb.jpg', zoom: '/images/sector-maps/sector-47-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 47' },
  { id: 'anant-raj-estate-sector-63', name: 'Anant Raj Estate, Sector 63', description: 'A high rise residential development by Anant Raj Limited on Golf Course Extension Road in Sector 63, known for its tall luxury towers.', thumb: '/images/sector-maps/anant-raj-estate-sector-63-thumb.jpg', zoom: '/images/sector-maps/anant-raj-estate-sector-63-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Anant Raj Estate, Sector 63' },
  { id: 'bptp-amstoria-sector-102', name: 'BPTP Amstoria, Sector 102', description: 'A large BPTP township on Dwarka Expressway in Sector 102, offering plots, villas and country floors close to the Delhi border.', thumb: '/images/sector-maps/bptp-amstoria-sector-102-thumb.jpg', zoom: '/images/sector-maps/bptp-amstoria-sector-102-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, BPTP Amstoria, Sector 102' },
  { id: 'dlf-alameda', name: 'DLF Alameda', description: 'A DLF independent floors colony in Sector 73 near Southern Peripheral Road and NH 8, known for spacious low rise floors.', thumb: '/images/sector-maps/dlf-alameda-thumb.jpg', zoom: '/images/sector-maps/dlf-alameda-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, DLF Alameda' },
  { id: 'dlf-garden-city', name: 'DLF Garden City', description: 'A large DLF township spanning Sectors 91 to 93 on Dwarka Expressway and Pataudi Road, known for plots and independent floors.', thumb: '/images/sector-maps/dlf-garden-city-thumb.jpg', zoom: '/images/sector-maps/dlf-garden-city-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, DLF Garden City' },
  { id: 'dlf-phase-1', name: 'DLF Phase 1', description: 'An established DLF colony in Sector 26A near MG Road, known for independent houses and tree lined streets close to Cyber Hub.', thumb: '/images/sector-maps/dlf-phase-1-thumb.jpg', zoom: '/images/sector-maps/dlf-phase-1-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, DLF Phase 1' },
  { id: 'dlf-phase-2', name: 'DLF Phase 2', description: 'A mature DLF colony in Sector 25 adjoining Cyber City, known for independent houses and proximity to MG Road metro.', thumb: '/images/sector-maps/dlf-phase-2-thumb.jpg', zoom: '/images/sector-maps/dlf-phase-2-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, DLF Phase 2' },
  { id: 'dlf-phase-3', name: 'DLF Phase 3', description: 'An older DLF colony in Sector 24 near NH 8, known for independent houses and easy access to Cyber City and Sikanderpur metro.', thumb: '/images/sector-maps/dlf-phase-3-thumb.jpg', zoom: '/images/sector-maps/dlf-phase-3-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, DLF Phase 3' },
  { id: 'dlf-phase-4', name: 'DLF Phase 4', description: 'A well established DLF colony in Sector 28 near Sushant Lok, known for independent houses and proximity to Galleria Market.', thumb: '/images/sector-maps/dlf-phase-4-thumb.jpg', zoom: '/images/sector-maps/dlf-phase-4-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, DLF Phase 4' },
  { id: 'dlf-phase-5', name: 'DLF Phase 5', description: 'An upscale DLF colony along Golf Course Road in Sector 43, known for villas, independent floors and DLF Club 5.', thumb: '/images/sector-maps/dlf-phase-5-thumb.jpg', zoom: '/images/sector-maps/dlf-phase-5-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, DLF Phase 5' },
  { id: 'dharuhera-industrial-complex', name: 'Dharuhera Industrial Complex', description: 'An automobile and component manufacturing belt on NH 48 near Rewari, home to Hero MotoCorp and several auto ancillary units.', thumb: '/images/sector-maps/dharuhera-industrial-complex-thumb.jpg', zoom: '/images/sector-maps/dharuhera-industrial-complex-zoom.jpg', source: 'HSIIDC, Approved Layout Plan, Dharuhera Industrial Complex' },
  { id: 'emerald-floors', name: 'Emerald Floors', description: 'An Emaar MGF low rise floors colony in Sector 65 near Golf Course Extension Road, part of the wider Emerald Hills township.', thumb: '/images/sector-maps/emerald-floors-thumb.jpg', zoom: '/images/sector-maps/emerald-floors-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Emerald Floors' },
  { id: 'green-wood-city', name: 'Green Wood City', description: 'A Unitech plotted colony in Sector 45 on Old Delhi Gurgaon Road, known for independent floors and villas.', thumb: '/images/sector-maps/green-wood-city-thumb.jpg', zoom: '/images/sector-maps/green-wood-city-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Green Wood City' },
  { id: 'imt-manesar', name: 'IMT Manesar', description: 'An HSIIDC developed industrial township on NH 8 near the Maruti Suzuki plant, known for auto, auto component and IT manufacturing units.', thumb: '/images/sector-maps/imt-manesar-thumb.jpg', zoom: '/images/sector-maps/imt-manesar-zoom.jpg', source: 'HSIIDC, Approved Layout Plan, IMT Manesar' },
  { id: 'malibu-town', name: 'Malibu Town', description: 'An Ansal API gated township on Sohna Road near Rajiv Chowk in Sector 47, known for plotted villas and builder floors.', thumb: '/images/sector-maps/malibu-town-thumb.jpg', zoom: '/images/sector-maps/malibu-town-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Malibu Town' },
  { id: 'mayfield-gardens', name: 'Mayfield Gardens', description: 'An SS Group township near Golf Course Extension Road and Sohna Road in Sector 51, known for landscaped low rise apartment clusters.', thumb: '/images/sector-maps/mayfield-gardens-thumb.jpg', zoom: '/images/sector-maps/mayfield-gardens-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Mayfield Gardens' },
  { id: 'nirvana-country', name: 'Nirvana Country', description: 'A Unitech gated township near Sohna Road and Golf Course Road in Sector 50, known for villas and independent floors.', thumb: '/images/sector-maps/nirvana-country-thumb.jpg', zoom: '/images/sector-maps/nirvana-country-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Nirvana Country' },
  { id: 'pace-city-1', name: 'Pace City I', description: 'An industrial and commercial estate near Hero Honda Chowk on NH 8, known for factories, warehousing and office space.', thumb: '/images/sector-maps/pace-city-1-thumb.jpg', zoom: '/images/sector-maps/pace-city-1-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Pace City I' },
  { id: 'palam-vihar', name: 'Palam Vihar', description: 'An established colony bordering Sectors 1 and 2 near the Delhi border, known for independent houses and a long settled, leafy character.', thumb: '/images/sector-maps/palam-vihar-thumb.jpg', zoom: '/images/sector-maps/palam-vihar-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Palam Vihar' },
  { id: 'palam-vihar-part-1', name: 'Palam Vihar Part 1', description: 'An older block of Palam Vihar near the Delhi border, known for independent houses and proximity to the Palam Vihar railway station.', thumb: '/images/sector-maps/palam-vihar-part-1-thumb.jpg', zoom: '/images/sector-maps/palam-vihar-part-1-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Palam Vihar Part 1' },
  { id: 'palam-vihar-part-2', name: 'Palam Vihar Part 2', description: 'A residential extension of Palam Vihar, known for independent floors and quiet, low density streets near NH 8.', thumb: '/images/sector-maps/palam-vihar-part-2-thumb.jpg', zoom: '/images/sector-maps/palam-vihar-part-2-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Palam Vihar Part 2' },
  { id: 'palam-vihar-part-3', name: 'Palam Vihar Part 3', description: 'A newer Palam Vihar extension, known for independent houses with convenient access to Dwarka and the Delhi border.', thumb: '/images/sector-maps/palam-vihar-part-3-thumb.jpg', zoom: '/images/sector-maps/palam-vihar-part-3-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Palam Vihar Part 3' },
  { id: 'raheja-aranya-city', name: 'Raheja Aranya City', description: 'A Raheja Group plotted township in Sohna\'s Sector 11 and 14, set against the Aravalli hills, known for green belt infrastructure.', thumb: '/images/sector-maps/raheja-aranya-city-thumb.jpg', zoom: '/images/sector-maps/raheja-aranya-city-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Raheja Aranya City' },
  { id: 'rosewood-city', name: 'Rosewood City', description: 'An Eros Group residential development on Sohna Road in Sector 49, known for high rise towers near Golf Course Extension Road.', thumb: '/images/sector-maps/rosewood-city-thumb.jpg', zoom: '/images/sector-maps/rosewood-city-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Rosewood City' },
  { id: 'sushant-lok-2', name: 'Sushant Lok II, Sector 55 & 56', description: 'An Ansal residential colony near the Sector 55 to 56 Rapid Metro station, known for independent floors and mid segment apartments.', thumb: '/images/sector-maps/sushant-lok-2-thumb.jpg', zoom: '/images/sector-maps/sushant-lok-2-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sushant Lok II, Sector 55 & 56' },
  { id: 'sector-1-pataudi-road', name: 'Sector 1, Pataudi Road', description: 'A developing residential pocket on Pataudi Road in Sector 1, known for emerging gated plots away from central Gurgaon.', thumb: '/images/sector-maps/sector-1-pataudi-road-thumb.jpg', zoom: '/images/sector-maps/sector-1-pataudi-road-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 1, Pataudi Road' },
  { id: 'ireo-city-sector-60', name: 'IREO City, Sector 60', description: 'An IREO high rise township off Golf Course Extension Road in Sector 60, known for the Skyon towers and an in township golf park.', thumb: '/images/sector-maps/ireo-city-sector-60-thumb.jpg', zoom: '/images/sector-maps/ireo-city-sector-60-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, IREO City, Sector 60' },
  { id: 'esencia-sector-67', name: 'Esencia, Sector 67', description: 'An Ansal API plotted township on Southern Peripheral Road in Sector 67, known for low rise green belt plots near Sohna Road.', thumb: '/images/sector-maps/esencia-sector-67-thumb.jpg', zoom: '/images/sector-maps/esencia-sector-67-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Esencia, Sector 67' },
  { id: 'sohna-master-plan-2031', name: 'Sohna Master Plan 2031', description: 'The Haryana government\'s land use blueprint for Sohna tehsil, guiding residential, commercial and industrial growth along the KMP Expressway corridor.', thumb: '/images/sector-maps/sohna-master-plan-2031-thumb.jpg', zoom: '/images/sector-maps/sohna-master-plan-2031-zoom.jpg', source: 'Sohna Master Plan 2031, Sohna Tehsil, Haryana' },
  { id: 'sushant-lok-3', name: 'Sushant Lok III, Sector 57', description: 'An Ansal Buildwell colony in Sector 57 near Southern Peripheral Road and Golf Course Road, known for affordable apartments and floors.', thumb: '/images/sector-maps/sushant-lok-3-thumb.jpg', zoom: '/images/sector-maps/sushant-lok-3-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sushant Lok III, Sector 57' },
  { id: 'saraswati-vihar', name: 'Saraswati Vihar', description: 'An old residential colony near MG Road in Sector 28, known for independent houses close to the MG Road metro station.', thumb: '/images/sector-maps/saraswati-vihar-thumb.jpg', zoom: '/images/sector-maps/saraswati-vihar-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Saraswati Vihar' },
  { id: 'sector-46', name: 'Sector 46', description: 'A central HUDA sector near Sohna Road and Golf Course Extension Road, known for builder floors and reputed schools nearby.', thumb: '/images/sector-maps/sector-46-thumb.jpg', zoom: '/images/sector-maps/sector-46-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 46' },
  { id: 'sector-51', name: 'Sector 51', description: 'A HUDA sector near NH 8 and Sohna Road, home to Mayfield Gardens and Artemis Hospital, known for mid rise apartments and builder floors.', thumb: '/images/sector-maps/sector-51-thumb.jpg', zoom: '/images/sector-maps/sector-51-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 51' },
  { id: 'sector-52', name: 'Sector 52', description: 'A central HUDA sector near Golf Course Extension Road, known for Ardee City and a large stock of builder floors.', thumb: '/images/sector-maps/sector-52-thumb.jpg', zoom: '/images/sector-maps/sector-52-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 52' },
  { id: 'sector-57', name: 'Sector 57', description: 'A HUDA sector along Golf Course Extension Road, known for high rise apartments, independent houses and the Hong Kong Bazaar market.', thumb: '/images/sector-maps/sector-57-thumb.jpg', zoom: '/images/sector-maps/sector-57-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sector 57' },
  { id: 'south-city-1', name: 'South City 1', description: 'A Unitech residential enclave near NH 8 and Golf Course Extension Road in Sector 41, known for independent floors close to Millennium City Centre metro.', thumb: '/images/sector-maps/south-city-1-thumb.jpg', zoom: '/images/sector-maps/south-city-1-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, South City 1' },
  { id: 'south-city-2', name: 'South City 2', description: 'A Unitech township between Sohna Road and Golf Course Extension Road spanning Sectors 49 and 50, known for apartments, villas and Park Hospital.', thumb: '/images/sector-maps/south-city-2-thumb.jpg', zoom: '/images/sector-maps/south-city-2-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, South City 2' },
  { id: 'sun-city-sector-54', name: 'Sun City, Sector 54', description: 'A Unitech township on Golf Course Road in Sector 54, known for the Suncity Heights towers and proximity to Sector 54 Chowk metro.', thumb: '/images/sector-maps/sun-city-sector-54-thumb.jpg', zoom: '/images/sector-maps/sun-city-sector-54-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sun City, Sector 54' },
  { id: 'sushant-lok-1', name: 'Sushant Lok 1', description: 'An early Ansal API colony near Golf Course Road in Sector 43, known for independent floors and one of Gurgaon\'s oldest planned private layouts.', thumb: '/images/sector-maps/sushant-lok-1-thumb.jpg', zoom: '/images/sector-maps/sushant-lok-1-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Sushant Lok 1' },
  { id: 'uppals-southend', name: "Uppal's Southend", description: 'An Uppal Group township on Sohna Road spanning Sectors 49 and 50, known for independent floors, villas and residential plots.', thumb: '/images/sector-maps/uppals-southend-thumb.jpg', zoom: '/images/sector-maps/uppals-southend-zoom.jpg', source: "HUDA, Approved Sector Layout Plan, Uppal's Southend" },
  { id: 'udyog-vihar', name: 'Udyog Vihar, Phase 1 to 5', description: 'An HSIIDC industrial estate near the Delhi border on NH 8, known for IT, BPO, textile and light manufacturing units across five phases.', thumb: '/images/sector-maps/udyog-vihar-thumb.jpg', zoom: '/images/sector-maps/udyog-vihar-zoom.jpg', source: 'HSIIDC, Approved Layout Plan, Udyog Vihar, Phase 1 to 5' },
  { id: 'vatika-india-next-1', name: 'Vatika India Next, Part 1', description: 'A Vatika Group integrated township near NH 8 and Dwarka Expressway in Sectors 82 to 85, known for apartments, independent floors and in house schools.', thumb: '/images/sector-maps/vatika-india-next-1-thumb.jpg', zoom: '/images/sector-maps/vatika-india-next-1-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Vatika India Next, Part 1' },
  { id: 'vatika-india-next-2', name: 'Vatika India Next, Part 2', description: 'A phase of Vatika\'s integrated township near Dwarka Expressway, known for independent floors and a dense mixed use retail belt.', thumb: '/images/sector-maps/vatika-india-next-2-thumb.jpg', zoom: '/images/sector-maps/vatika-india-next-2-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Vatika India Next, Part 2' },
  { id: 'vatika-india-next-3', name: 'Vatika India Next, Part 3', description: 'A phase of Vatika India Next near Dwarka Expressway, known for villas and group housing clusters built around in township parks.', thumb: '/images/sector-maps/vatika-india-next-3-thumb.jpg', zoom: '/images/sector-maps/vatika-india-next-3-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Vatika India Next, Part 3' },
  { id: 'vatika-india-next-4', name: 'Vatika India Next, Part 4', description: 'A phase of Vatika\'s township near NH 8, known for independent floors close to the township\'s central commercial belt.', thumb: '/images/sector-maps/vatika-india-next-4-thumb.jpg', zoom: '/images/sector-maps/vatika-india-next-4-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Vatika India Next, Part 4' },
  { id: 'vatika-india-next-5', name: 'Vatika India Next, Part 5', description: 'The newer Vatika INXT 2 extension near Dwarka Expressway, known for Sovereign Floors and low rise plotted development.', thumb: '/images/sector-maps/vatika-india-next-5-thumb.jpg', zoom: '/images/sector-maps/vatika-india-next-5-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Vatika India Next, Part 5' },
  { id: 'vipul-world', name: 'Vipul World', description: 'A Vipul Ltd mixed use township on Sohna Road in Sector 48, known for residential towers, builder floors and an in house commercial complex.', thumb: '/images/sector-maps/vipul-world-thumb.jpg', zoom: '/images/sector-maps/vipul-world-zoom.jpg', source: 'HUDA, Approved Sector Layout Plan, Vipul World' },
];

export const PROJECTS: Project[] = [
  {
    id: 'elevate-vista',
    name: 'Hines Elevate Vista',
    location: 'Sector 63A, Golf Course Extension Road, Gurugram',
    priceRange: '₹7.5 Cr – ₹12 Cr',
    pricePerSqFt: '₹20,000 – ₹22,000/sq.ft',
    sizeRange: '3,600 to 4,500 Sq. Ft.',
    possessionDate: 'On Request',
    type: 'Ultra Luxury Residential',
    status: 'New Launch',
    category: 'Investment',
    subCategory: 'Residential',
    image: '/images/elevate-vista.jpg',
    developer: 'Hines & Conscient',
    rera: 'HARERA 69 of 2026',
    description: 'Elevate Vista by Hines & Conscient redefines ultra-luxury living on Golf Course Extension Road. Offering 3.5 and 4.5 BHK residences of 3,600 to 4,500 sq ft in Sector 63A, it delivers world-class amenities, private lift lobbies and curated finishes by global design studios.',
    mapQuery: 'Conscient+Hines+Elevate+Vista+Sector+63A+Gurugram',
    highlights: ['3.5 & 4.5 BHK Ultra-Luxury', 'Golf Course Extension Road', 'HARERA 69 of 2026', 'Private Lift Lobbies', 'By Hines & Conscient', 'Starting ₹7.5 Cr'],
    amenities: ['Sky Lounge', 'Luxury Clubhouse', 'Swimming Pool', 'Fitness Centre', 'Concierge Service', 'Private Lift Lobby'],
    unitMix: [
      { type: '3.5 BHK', size: '3,600 Sq. Ft.', price: '₹7.5 Cr onwards' },
      { type: '4.5 BHK', size: '4,500 Sq. Ft.', price: '₹10 Cr onwards' }
    ],
    locationAdvantage: ['Golf Course Extension Road, Sector 63A', 'Adjacent to Golf Courses', 'Near Sector 63 Corporate Hub', 'Rapid Metro Access']
  },
  {
    id: 'max-estate-59',
    name: 'Max Estate 59',
    location: 'Sector 59, Golf Course Extension Road, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: '5,000 to 6,000+ Sq. Ft.',
    possessionDate: 'On Request',
    type: 'Ultra Luxury Residential',
    status: 'New Launch',
    category: 'Investment',
    subCategory: 'Residential',
    image: '/images/max-estate-59.webp',
    developer: 'Max Estates Ltd',
    rera: 'Registration Awaited',
    totalUnits: 240,
    towers: 2,
    landArea: 'On Request',
    description: 'Bungalows in the sky on Golf Course Extension Road — Max Estate 59 offers 4 BHK residences of 5,000 and 6,000 sq ft, plus townhouses and penthouses, across two Neo-Georgian towers with only 3 homes per floor. Each residence has two private lifts, 270° wraparound balconies and no shared walls. Built around Max Estates\' Livewell philosophy with IGBC Platinum pre-certification and a Lutyens-inspired clubhouse connected by a signature eco-bridge.',
    mapQuery: 'Max+Estates+Sector+59+Archview+Drive+Gurugram',
    highlights: ['Only 3 Homes Per Floor', '2 Private Lifts Per Home', '270° Wraparound Balconies', 'IGBC Platinum Pre-Certified', 'Neo-Georgian Lutyens Architecture', 'Max Livewell Philosophy'],
    amenities: ['Lutyens-Inspired Clubhouse', 'Signature Eco-Bridge', 'Biophilic & Nature Design', 'Community & Wellness Spaces', '8 Lifts Per Tower', 'Private Lift Lobbies'],
    unitMix: [
      { type: '4 BHK + Study + Staff', size: '5,000 Sq. Ft.', price: 'Price on Request' },
      { type: '4 BHK + Family Lounge + Study + Staff', size: '6,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Townhouse', size: 'On Request', price: 'Price on Request' },
      { type: 'Penthouse', size: 'On Request', price: 'Price on Request' }
    ],
    locationAdvantage: ['Golf Course Extension Road, Sector 59', 'Near Magnum Global Park & Sector 58', 'Proximity to GCER Corporate Corridor', 'Connected to Sohna Road & Golf Course Road']
  },
  {
    id: 'dlf-arbour',
    name: 'DLF The Arbour',
    location: 'Sector 63, Gurgaon',
    priceRange: '₹ 9.3 Cr to ₹ 9.5 Cr',
    pricePerSqFt: '₹ 23,500 to 24,000/sq.ft',
    sizeRange: '3,900+ Sq. Ft.',
    possessionDate: 'March 2030',
    type: 'Ultra Luxury Residential',
    status: 'Sold Out / Resale Only',
    category: 'Investment',
    subCategory: 'Residential',
    image: '/images/IMG_4957.jpg',
    developer: 'DLF Ltd',
    rera: 'GGM/671/403/2023/15',
    totalUnits: 1137,
    towers: 5,
    floors: 38,
    landArea: '25 Acres',
    description: 'A masterpiece of low density luxury living defined by expansive decks and state of the art amenities. The Arbour represents the pinnacle of institutional grade development in New Gurgaon with just 2 apartments per core.',
    mapQuery: 'DLF+The+Arbour+Sector+63+Gurgaon',
    highlights: ['Low Density Living', 'Expansive Decks', '1.25 Lakh Sq.Ft. Clubhouse', 'High Appreciation Potential'],
    amenities: ['Concierge Service', 'Temperature Controlled Pool', 'Private Elevator Lobbies', 'Business Center'],
    unitMix: [
      { type: '4 BHK + Staff', size: '3,900+ Sq. Ft.', price: '₹ 9.3 Cr onwards' }
    ],
    locationAdvantage: ['Connected to Golf Course Extn Road', 'Near Rapid Metro', 'Proximity to Cyber City']
  },
  {
    id: 'dlf-privana',
    name: 'DLF Privana South',
    location: 'Sector 76 to 77, Gurgaon',
    priceRange: '₹ 7.5 Cr Onwards',
    pricePerSqFt: '₹ 21,000/sq.ft',
    sizeRange: '3,577 to 5,472 Sq. Ft.',
    possessionDate: 'July 2029',
    type: 'Luxury Residential',
    status: 'Under Construction',
    category: 'Investment',
    subCategory: 'Residential',
    image: '/images/Privana South.jpeg',
    developer: 'DLF Ltd',
    rera: 'HARERA/GGM/772/504/2023/116',
    totalUnits: 1113,
    towers: 7,
    floors: 40,
    landArea: '25 Acres',
    description: 'Overlooking the Aravallis, Privana South is a sanctuary of nature and luxury. Designed for the discerning investor looking for long term value creation in an emerging micro market.',
    mapQuery: 'DLF+Privana+South+Sector+76+Gurgaon',
    highlights: ['Aravalli Views', 'Integrated Township', 'Sustainable Design', 'Strategic Connectivity'],
    amenities: ['Forest Trails', 'Sports Complex', 'Fine Dining', 'Wellness Spa'],
    unitMix: [
      { type: '4 BHK', size: '3,577 Sq. Ft.', price: '₹ 7.5 Cr*' },
      { type: 'Penthouse', size: '5,472 Sq. Ft.', price: '₹ 11.5 Cr*' }
    ],
    locationAdvantage: ['Direct Access to NH 8', 'Close to Manesar Industrial Hub', 'Future Growth Corridor']
  },
  {
    id: 'emaar-serenity',
    name: 'Emaar Serenity Hills',
    location: 'Sector 86, Gurgaon',
    priceRange: '₹ 2.95 Cr to ₹ 4.4 Cr',
    pricePerSqFt: '₹ 17,000 to 18,000/sq.ft',
    sizeRange: '1,700 to 2,800 Sq. Ft.',
    possessionDate: 'September 2030',
    type: 'Premium Residential',
    status: 'New Launch',
    category: 'Investment',
    subCategory: 'Residential',
    image: '/images/Emaar-Serenity-Hills-86.png',
    developer: 'Emaar India',
    rera: 'GGM/993/725/2025/96',
    totalUnits: 1500,
    towers: 13,
    landArea: '25.9 Acres',
    description: 'Modern architecture meets serene landscapes. An ideal investment for those seeking rental yield and steady capital appreciation backed by the global Emaar brand.',
    mapQuery: 'Emaar+Serenity+Hills+Sector+86+Gurgaon',
    highlights: ['Efficient Layouts', 'Global Brand', 'High Rental Yield Potential', 'Community Living'],
    amenities: ['Retail Plaza', 'Kids Play Areas', 'Gymnasium', 'Swimming Pool'],
    unitMix: [
      { type: '3 BHK', size: '1,700 Sq. Ft.', price: '₹ 2.95 Cr*' },
      { type: '4 BHK', size: '2,800 Sq. Ft.', price: '₹ 4.4 Cr*' }
    ],
    locationAdvantage: ['Easy Access to Dwarka Expressway', 'Established Social Infrastructure', 'Near IGI Airport']
  },
  {
    id: 'westin-residences',
    name: 'The Westin Residences',
    location: 'Sector 103, Dwarka Expressway',
    priceRange: '₹ 6.75 Cr to ₹ 12 Cr',
    pricePerSqFt: '₹ 25,750 to 26,750/sq.ft',
    sizeRange: '2,693 to 4,329 Sq. Ft.',
    possessionDate: 'December 2029',
    type: 'Branded Residences',
    status: 'Under Construction',
    category: 'Investment',
    subCategory: 'Residential',
    image: '/images/westin-residences.png',
    developer: 'Whiteland Corporation x Westin Hotels',
    rera: 'RC/REP/HARERA/GGM/65,66,67/2024',
    towers: 6,
    floors: 49,
    landArea: '21 Acres',
    description: 'The epitome of hotel integrated living. 5 star Westin hospitality services within your private residence. A trophy asset for the ultra HNI portfolio with 75,000 sq.ft. clubhouse.',
    mapQuery: 'Westin+Residences+Sector+103+Dwarka+Expressway+Gurgaon',
    highlights: ['5 Star Westin Hospitality', 'Concierge & Valet', '75,000 Sq.Ft. Clubhouse', 'G+49 Towers'],
    amenities: ['Housekeeping', 'In residence Dining', 'Spa & Sauna', 'Multi cuisine Restaurants'],
    unitMix: [
      { type: '3 BHK', size: '2,693 to 2,939 Sq. Ft.', price: '₹ 6.75 Cr*' },
      { type: '4 BHK', size: '3,750 to 4,329 Sq. Ft.', price: '₹ 10.03 Cr*' }
    ],
    locationAdvantage: ['Direct Dwarka Expressway Access', 'Near IGI Airport', 'Connected to Golf Course Road']
  },
  {
    id: 'dlf-gardencity-arcade',
    name: 'DLF Gardencity Arcade',
    location: 'Sector 92, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Options Available',
    possessionDate: 'Ready to Occupy',
    type: 'Neighbourhood Retail Shop',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Retail',
    image: '/images/gardencity-arcade.jpg',
    developer: 'DLF Limited',
    rera: 'RERA-GRG-PROJ-980-2021',
    landArea: 'Available on Request',
    description: "DLF Gardencity Arcade is a thriving neighbourhood retail destination within the prestigious DLF Gardencity township in Sector 92, New Gurugram, designed to serve a captive residential community of 15,000 families and counting. Offering ground-floor retail shops of 306 and 464 Sq. Ft., it is ideal for F&B, convenience retail, services, and lifestyle brands seeking a stable, high-footfall address in one of Gurugram's fastest-growing township corridors.",
    mapQuery: 'DLF+Gardencity+Arcade+Sector+92+Gurugram',
    highlights: ['Within DLF Gardencity Township', 'Captive Catchment of 15,000 Families', 'Ground-Floor Retail Shops', '306 Sq. Ft. & 464 Sq. Ft. Units', 'RERA Registered Project', 'New Gurugram Growth Corridor'],
    amenities: ['100% Power Backup', 'Ample Surface Parking', '24x7 Security', 'Dedicated Retail Frontage', 'Wide Internal Roads', 'Proximity to DLF Residences'],
    unitMix: [
      { type: 'Retail Shop', size: '306 Sq. Ft.', price: 'Price on Request' },
      { type: 'Retail Shop', size: '464 Sq. Ft.', price: 'Price on Request' }
    ],
    locationAdvantage: ['Sector 92, New Gurugram', 'Within DLF Gardencity integrated township', 'NH-48 (Delhi-Jaipur Highway) in under 10 minutes', 'Upcoming Dwarka Expressway metro connectivity', 'Close to Sector 90-93 premium residential belt']
  },
  {
    id: 'elan-paradise',
    name: 'Elan Paradise',
    location: 'Sector 50, Nirvana Country, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'Luxury Retail & Entertainment Complex',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Retail',
    image: '/images/elan-paradise.jpeg',
    developer: 'Elan Limited',
    rera: '59/2022',
    landArea: '3.35 Acres',
    description: "Elan Paradise is the greatest luxury retail revolution in Sector 50, Nirvana Country, Gurugram, an exclusive commercial destination spanning 3.35 acres, designed by UHA and ARCOP. It features double height high street retail, a 5 screen multiplex with premium snack lounge, fine dining, a multi cuisine food court, and a mesmerizing water body integrated throughout the design, all surrounded by a dense premium residential catchment in Nirvana Country.",
    mapQuery: 'Elan+Paradise+Sector+50+Nirvana+Country+Gurugram',
    highlights: ['5 Screen Multiplex with Premium Snack Lounge', 'Double Height High Street Luxury Retail', 'Fine Dining & Multi Cuisine Food Court', 'Mesmerizing Integrated Water Body', 'Designed by UHA & ARCOP', 'Dense Residential Catchment in Nirvana Country'],
    amenities: ['High Speed Elevators', 'Escalators', '100% Power Backup', 'Food Court', 'Multiplex Cinema', 'Water Body Feature', 'Fine Dining Restaurants', 'CCTV Surveillance', 'Ample Parking', 'Differently abled Access'],
    unitMix: [
      { type: 'Retail Unit', size: 'Multiple Sizes', price: 'Price on Request' },
      { type: 'Double Height Unit', size: 'Multiple Sizes', price: 'Price on Request' },
      { type: 'F&B / Restaurant', size: 'Multiple Sizes', price: 'Price on Request' }
    ],
    locationAdvantage: ['Sector 50, Nirvana Country, Gurugram', 'Connected to Golf Course Extension Road', 'Easy access from NH 8 & Delhi', 'Seamless access from wide Sector Road', 'Surrounded by premium low & high rise residences']
  },
  {
    id: 'elan-town-centre',
    name: 'Elan Town Centre',
    location: 'Sector 67, Sohna Road, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'High Street Retail & Entertainment',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Retail',
    image: '/images/elan-town-centre.webp',
    developer: 'Elan Limited',
    landArea: '2 Acres',
    description: "Elan Town Centre is a high street retail paradise on Sohna Road, Sector 67, Gurugram, designed by ARCOP and positioned among dense residential townships and IT parks. Spread across lower ground to 2nd floor with 400 units ranging from 300 to 1,500 sq. ft., it features double height retail shops, a 4 screen PVR multiplex, a gourmet food court with fine dining, and a premium flea market, making it one of Sohna Road's most vibrant commercial hubs.",
    mapQuery: 'Elan+Town+Centre+Sector+67+Sohna+Road+Gurugram',
    highlights: ['4 Screen PVR Silver Multiplex', 'Double Height High Street Retail', 'Gourmet Food Court & Fine Dining', 'Premium Flea Market', '400 Units to 300 to 1,500 Sq. Ft.', 'Surrounded by Residential Townships & IT Parks'],
    amenities: ['High Speed Escalators & Elevators', '100% Power Backup', 'Food Court', 'PVR Multiplex', '24x7 Security', 'Ample Parking', 'Professional Maintenance', 'Differently abled Access'],
    unitMix: [
      { type: 'Retail Unit', size: '300 to 1,500 Sq. Ft.', price: 'Price on Request' },
      { type: 'Double Height Unit', size: 'Multiple Sizes', price: 'Price on Request' },
      { type: 'F&B / Food Court', size: 'Multiple Sizes', price: 'Price on Request' }
    ],
    locationAdvantage: ['Sector 67, Sohna Road, Gurugram', 'Connected to NH 48 via Rajiv Chowk', 'Surrounded by SEZs, IT parks & prestigious schools', 'Dense residential township catchment on Sohna Road', 'Easy access to Golf Course Extension Road']
  },
  {
    id: 'elan-miracle',
    name: 'Elan Miracle',
    location: 'Sector 84, Dwarka Expressway, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'Luxury Retail & Entertainment Destination',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Retail',
    image: '/images/elan-miracle.jpeg',
    developer: 'Elan Buildcon Pvt. Ltd.',
    rera: '190/2017',
    landArea: '5.92 Acres',
    description: "Elan Miracle is an iconic luxury retail landmark on Dwarka Expressway, Sector 84, Gurugram, a gleaming combination of high street retail, hospitality, and vibrant entertainment spread across 5.92 acres. Anchored by a 6 screen PVR multiplex, rooftop fine dining, and 70+ brands including McDonald's, Domino's, Nykaa, Puma, Bata, and Subway, it is one of the most complete retail destinations on the Dwarka Expressway corridor, with an Occupancy Certificate received in March 2023.",
    mapQuery: 'Elan+Miracle+Sector+84+Dwarka+Expressway+Gurugram',
    highlights: ['6 Screen PVR Multiplex Cinema', 'Double Height High Street Retail', 'Rooftop Fine Dining Restaurants', 'Luxury Service Apartments & Office Spaces', '70+ Brands including McDonald\'s, Nykaa, Puma', 'OC Received, Ready to Occupy'],
    amenities: ['High Speed Elevators', 'Escalators', '100% Power Backup', 'Food Court', '6 Screen PVR Multiplex', 'Rooftop Seating', 'Premium Snack Lounge', 'Office Break Out Areas', 'CCTV Surveillance', 'Ample Parking'],
    unitMix: [
      { type: 'Retail Unit', size: 'Multiple Sizes', price: 'Price on Request' },
      { type: 'Double Height Unit', size: 'Multiple Sizes', price: 'Price on Request' },
      { type: 'F&B / Restaurant', size: 'Multiple Sizes', price: 'Price on Request' }
    ],
    locationAdvantage: ['Sector 84, Dwarka Expressway, Gurugram', 'Well connected to Delhi, Manesar & IGI Airport', 'Close to Golf Course Extension Road', 'Large residential catchment on Dwarka Expressway corridor', 'Easy access to NH 48 & KMP Expressway']
  },
  {
    id: 'elan-mercado',
    name: 'Elan Mercado',
    location: 'Sector 80, NH 8, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'Mixed Use Retail & Hospitality',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Retail',
    image: '/images/elan-mercado.webp',
    developer: 'Elan Limited',
    rera: '189/2017',
    landArea: '2.99 Acres',
    description: "Elan Mercado is the landmark of New Gurugram, a premium mixed use development on NH 8, Sector 80, combining double height high street retail, a 4 screen PVR multiplex, fine dining, a multi cuisine food court, and luxury service apartments. With an Occupancy Certificate received in October 2022 and tenants including PVR Cinemas, KFC, Domino's, Pizza Hut, Costa Coffee, and Bikanervala, it is one of the most vibrant retail destinations on the NH 8 corridor.",
    mapQuery: 'Elan+Mercado+Sector+80+NH8+Gurugram',
    highlights: ['4 Screen PVR Multiplex Cinema', 'Double Height High Street Retail', 'Fine Dining & Multi Cuisine Food Court', 'Luxury Service Apartments on Upper Floors', 'Premium Snack Lounge & Concierge', 'OC Received, Ready to Occupy'],
    amenities: ['High Speed Elevators', 'Escalators', '100% Power Backup', 'Food Court', 'PVR Multiplex', 'Concierge Services', 'CCTV Surveillance', 'Ample Parking', 'Fine Dining Restaurants', 'Differently abled Access'],
    unitMix: [
      { type: 'Retail Unit', size: 'Multiple Sizes', price: 'Price on Request' },
      { type: 'Double Height Unit', size: 'Multiple Sizes', price: 'Price on Request' },
      { type: 'F&B / Restaurant', size: 'Multiple Sizes', price: 'Price on Request' }
    ],
    locationAdvantage: ['Sector 80, on NH 8, Landmark of New Gurugram', '5 Minutes from IMT Manesar', 'Connected to Dwarka Expressway & Golf Course Extension Road', 'Easy access to Delhi Jaipur Highway', 'Large residential catchment in New Gurugram sectors']
  },
  {
    id: 'elan-epic',
    name: 'Elan Epic',
    location: 'Sector 70, Southern Peripheral Road, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'Luxury High Street Retail & Entertainment',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Retail',
    image: '/images/elan-epic.jpeg',
    developer: 'Elan Limited',
    rera: 'RC/REP/HARERA/GGM/2018/30',
    landArea: '3.525 Acres',
    description: "Elan Epic is a landmark luxury commercial retail destination on Southern Peripheral Road, Sector 70, Gurugram, the epitome of fine retail, distinctive entertainment, and blissful dining. Spanning 3.525 acres, it features double height high street retail, hanging retail pods, a 5 screen NY Cinemas multiplex, a floating restaurant with panoramic views, the largest water body feature in any retail development in the vicinity, and a curated mix of brands including Nykaa, Adidas, ASICS, Levi's, Miniso, and Barista.",
    mapQuery: 'Elan+Epic+Sector+70+Southern+Peripheral+Road+Gurugram',
    highlights: ['Double Height High Street Luxury Retail', '5 Screen NY Cinemas Multiplex', 'Floating Restaurant with Panoramic Views', 'Hanging Retail Pods, Unique Design Element', 'Largest Water Body Feature', 'OC Received, Ready to Occupy'],
    amenities: ['High Speed Elevators', 'Escalators', '100% Power Backup', 'Multi Cuisine Food Court', 'Multiplex Cinema', 'Floating Restaurant', 'Water Body Feature', 'CCTV Surveillance', 'Ample Parking', 'Direct SPR Access'],
    unitMix: [
      { type: 'Retail Unit', size: 'Multiple Sizes', price: 'Price on Request' },
      { type: 'Double Height Unit', size: 'Multiple Sizes', price: 'Price on Request' },
      { type: 'F&B / Restaurant', size: 'Multiple Sizes', price: 'Price on Request' }
    ],
    locationAdvantage: ['Southern Peripheral Road (SPR), Sector 70', '5 Minutes from NH 8', 'Close to Golf Course Extension Road', 'Dense premium residential catchment area', 'Direct accessibility from SPR']
  },
  {
    id: 'aipl-joy-street',
    name: 'AIPL Joy Street',
    location: 'Sector 66, Golf Course Extn Road, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'Mixed Use Retail & Lifestyle Hub',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Retail',
    image: '/images/aipl-joy-street.webp',
    developer: 'Advance India Projects Limited (AIPL)',
    rera: '157 of 2017',
    landArea: '4 Acres',
    description: "AIPL Joy Street is a landmark mixed use lifestyle destination on Golf Course Extension Road, Sector 66, Gurugram, blending shopping, F&B, entertainment, and offices across 15 floors and 3 lakh sq. ft. of retail space. Anchored by a PVR INOX 6 screen multiplex and a Mediterranean inspired La Feria boulevard with a Grand Piazza, it hosts top brands including Haldiram's, Blue Tokai, Levi's, Calvin Klein, Mango, and Fabindia, making it one of the most vibrant retail destinations on the Golf Course Extension corridor.",
    mapQuery: 'AIPL+Joy+Street+Sector+66+Golf+Course+Extension+Road+Gurugram',
    highlights: ['Mediterranean La Feria Boulevard & Grand Piazza', 'PVR INOX 6 Screen Multiplex', 'High Street Retail on Ground & 1st Floor', 'Tenants: Haldiram\'s, Blue Tokai, Calvin Klein, Mango', '3 Level Basement + Surface Parking', 'RERA Registered'],
    amenities: ['High Speed Elevators', 'Escalators', '100% Power Backup', 'Central Air Conditioning', '3 Level Basement Parking', 'Food Court & Restaurants', 'Multiplex Cinema', 'Misting Systems', 'CCTV Surveillance', 'Differently abled Access'],
    unitMix: [
      { type: 'Retail Unit', size: 'Multiple Sizes', price: 'Price on Request' },
      { type: 'F&B / Restaurant', size: 'Multiple Sizes', price: 'Price on Request' },
      { type: 'Office / Smart Suite', size: 'Multiple Sizes', price: 'Price on Request' }
    ],
    locationAdvantage: ['Golf Course Extension Road, Sector 66', 'Adjacent to M3M Merlin & Ansal Escencia', 'CK Birla Hospital, 6.3 km | Medanta, 7.5 km', 'Sector 55 to 56 Metro Station, 7.9 km', 'IGI Airport, 24.1 km']
  },
  {
    id: 'aipl-joy-district',
    name: 'AIPL Joy District',
    location: 'Sector 88, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'Destination Shopping Centre',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Retail',
    image: '/images/aipl-joy-district.webp',
    developer: 'Advance India Projects Limited (AIPL)',
    rera: 'GGM/780/512/2024/07',
    landArea: '10.42 Acres',
    description: "AIPL Joy District is Gurugram's largest destination shopping centre in Sector 88, spanning 1.2 million sq. ft. across four levels on 10.42 acres. Designed by Design Forum International, it features double height retail facades, aqua themed atriums, a central atrium event space with a cultural fountain, sky garden at the F&B level, 40+ cafes and fine dining restaurants, and floating corridors linking retail blocks, all positioned adjacent to Dwarka Expressway and NH 8.",
    mapQuery: 'AIPL+Joy+District+Sector+88+Gurugram',
    highlights: ['1.2 Million Sq. Ft. Across 4 Levels', 'Central Atrium with Cultural Fountain', 'Sky Garden at F&B Level', '40+ Cafes & Fine Dining Restaurants', 'Iconic Facade with Integrated LED Screens', 'Adjacent to Dwarka Expressway & NH 8'],
    amenities: ['High Speed Elevators', 'Escalators', 'Double Height Retail Facades', 'Super Large Basements', '100% Power Backup', 'Aqua Themed Atriums', 'Floating Corridors', 'Sky Garden', 'Gated Security', 'Ample Parking'],
    unitMix: [
      { type: 'Retail Unit', size: 'Multiple Sizes', price: 'Price on Request' },
      { type: 'F&B / Restaurant', size: 'Multiple Sizes', price: 'Price on Request' },
      { type: 'Entertainment / Anchor', size: 'Multiple Sizes', price: 'Price on Request' }
    ],
    locationAdvantage: ['Adjacent to Dwarka Expressway & National Highway 8', 'KMP Expressway connectivity', 'Trump Tower, 2.4 km', 'Patudi Road, 6.7 km | ISBT, 8.0 km', 'Surrounded by large scale residential catchment in Sector 88']
  },
  {
    id: 'aipl-joy-square',
    name: 'AIPL Joy Square',
    location: 'Sector 63A, Golf Course Extn Road, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'High Street Retail & Serviced Residences',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Retail',
    image: '/images/aipl-joy-square.webp',
    developer: 'Advance India Projects Limited (AIPL)',
    rera: '259 of 2017',
    landArea: '2.84 Acres',
    description: "AIPL Joy Square is a vibrant high street marketplace in Sector 63A, Gurugram, offering ground and first floor retail with a curated mix of fashion, dining, and lifestyle brands. Designed by DP Architects (Singapore), the G+9 development features 3 level basement parking, EV charging points, and branded serviced residences on upper floors, all positioned off Golf Course Extension Road with seamless connectivity to key parts of Gurugram.",
    mapQuery: 'AIPL+Joy+Square+Sector+63A+Golf+Course+Extension+Road+Gurugram',
    highlights: ['Designed by DP Architects, Singapore', 'High Street Retail on Ground & 1st Floor', 'Tenants: Calvin Klein, Tommy Hilfiger, Mango, Chaayos', '3 Level Basement + Surface Parking', 'EV Charging Points', 'RERA Registered'],
    amenities: ['High Speed Elevators', 'Escalators', '100% Power Backup', '3 Level Basement Parking', 'Surface Parking', 'EV Charging Points', 'CCTV Surveillance', 'Differently abled Access', 'Restaurants & Dining'],
    unitMix: [
      { type: 'Retail Unit', size: 'Multiple Sizes', price: 'Price on Request' },
      { type: 'Double Height Unit', size: 'Multiple Sizes', price: 'Price on Request' }
    ],
    locationAdvantage: ['Off Golf Course Extension Road, Sector 63A', 'Sector 55 to 56 Metro Station, 4.8 km', 'Artemis Hospital, 6.3 km | Medanta, 9.5 km', '18+ educational institutions nearby', 'Surrounded by premium residential complexes within 6 km']
  },
  {
    id: 'aipl-joy-central',
    name: 'AIPL Joy Central',
    location: 'Sector 65, Golf Course Extn Road, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'Mixed Use Retail & Commercial',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Retail',
    image: '/images/aipl-joy-central.avif',
    developer: 'Advance India Projects Limited (AIPL)',
    rera: 'No. 183 of 2017',
    floors: 22,
    landArea: '3.98 Acres',
    description: "AIPL Joy Central is a landmark mixed use development on Golf Course Extension Road, Sector 65, Gurugram, combining high street retail, a food court, multiplex, and Grade A office spaces across 22 floors with a striking 415 ft frontage. With 5 level basement parking, air conditioned stores, and a curated tenant mix including Blue Tokai, ASICS, Bluestone and Celio, it is one of Gurugram's premier retail and commercial destinations.",
    mapQuery: 'AIPL+Joy+Central+Sector+65+Golf+Course+Extension+Road+Gurugram',
    highlights: ['22 Floors | 415 Ft Street Frontage', 'Double Height Ground Floor Units', 'Food Court, Restaurants & Multiplex', 'Tenants: Blue Tokai, ASICS, Bluestone', '5 Level Basement Parking', 'GRIHA Sustainability Certified'],
    amenities: ['High Speed Elevators', 'Escalators', '100% Power Backup', 'Air Conditioned Stores', '5 Level Basement Parking', 'Valet & Taxi Services', 'CCTV Surveillance', 'ATM Facilities', 'Differently abled Access'],
    unitMix: [
      { type: 'Retail Unit', size: 'Multiple Sizes', price: 'Price on Request' },
      { type: 'Double Height Unit', size: 'Multiple Sizes', price: 'Price on Request' },
      { type: 'Office Space', size: 'Multiple Sizes', price: 'Price on Request' }
    ],
    locationAdvantage: ['On Golf Course Extension Road, 0.3 km from main road', 'Rapid Metro access, 5.6 km', 'HUDA City Centre Metro, 8.0 km', 'IGI Airport, 22.7 km', '18+ hospitals & schools in the vicinity']
  },
  {
    id: 'aipl-joy-gallery',
    name: 'AIPL Joy Gallery',
    location: 'Sector 66, Golf Course Extn Road, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'High Street Retail',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Retail',
    image: '/images/aipl-joy-gallery.jpg',
    developer: 'Advance India Projects Limited (AIPL)',
    rera: 'GGM/404/136/2020/20',
    landArea: '4.418 Acres',
    description: "AIPL Joy Gallery is a landmark high street retail destination on Golf Course Extension Road, Sector 66, Gurugram. Designed by DPA Consultants (Singapore), it spans 3,38,699 Sq. Ft. across 4 levels, offering a curated mix of fashion, dining, and entertainment. With double height retail units, five level basement parking, and proximity to premium residential catchments, it is Gurugram's most vibrant retail and leisure address.",
    mapQuery: 'AIPL+Joy+Gallery+Sector+66+Golf+Course+Extension+Road+Gurugram',
    highlights: ['Designed by DPA Consultants, Singapore', 'Double Height Ground & 2nd Floor Units', '4 Level Retail + 5 Level Basement Parking', 'Brands: UCB, Mango, Rare, Celio', 'Valet Parking & 100% Power Backup', 'RERA Registered'],
    amenities: ['High Speed Elevators', 'Escalators', '100% Power Backup', '5 Level Basement Parking', 'Valet Parking', 'CCTV Surveillance', 'ATM Facilities', 'Drop off Area', 'Differently abled Access'],
    unitMix: [
      { type: 'Retail Unit', size: 'Multiple Sizes', price: 'Price on Request' },
      { type: 'Double Height Unit', size: 'Multiple Sizes', price: 'Price on Request' }
    ],
    locationAdvantage: ["On Golf Course Extension Road, one of Gurugram's fastest growing corridors", '10 min drive to Sector 55 to 56 Rapid Metro Station', '1.6 km to AIPL Joy Central', 'Trump Tower, 2.4 km | M3M Golf Estates, 1.9 km', 'Proximity to CK Birla, Artemis & Medanta hospitals']
  },
  {
    id: 'gardencity-arcade',
    name: 'DLF Gardencity Arcade',
    location: 'Sector 92, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Options Available',
    possessionDate: 'Ready to Occupy',
    type: 'Retail Shopping Arcade',
    status: 'Available for Sale',
    category: 'Investment',
    subCategory: 'Commercial',
    segment: 'Retail',
    image: '/images/gardencity-arcade.jpg',
    developer: 'DLF Limited',
    rera: 'RC/REP/HARERA/GGM/537/269/2022/12',
    landArea: '200 m Frontage on 60m Road',
    description: "DLF Gardencity Arcade is a premium first-floor retail investment by DLF in Sector 92, DLF Gardencity, Gurugram. LSR Realty holds exclusive inventory of ready-to-occupy retail shops on the First Floor, ranging from 229 to 691 sq.ft. carpet area (490 to 1,475 sq.ft. super area), ideal for apparel, food & beverage, services, and lifestyle retail. Positioned within a 15,000-family captive catchment and fronting a 60-metre wide road with 200 metres of uninterrupted retail frontage, these shops offer investors a rare combination of DLF brand assurance, strong footfall fundamentals, and a highly under-served neighbourhood retail demand.",
    mapQuery: 'Gardencity+Arcade+Sector+92+DLF+Gardencity+Gurugram',
    highlights: ['First-Floor Shops — Exclusive LSR Inventory', 'Carpet Area: 229 to 691 Sq. Ft.', 'DLF Developed — RERA Registered', '200m Frontage on 60m Wide Road', 'Captive Catchment: 15,000+ Families', 'Ready to Occupy — Immediate Registration'],
    amenities: ['100% Power Backup', 'Multi Tier Security', 'Wide Internal Roads', 'Ample Parking', 'Escalator & Lift Access', 'DLF Quality Construction', 'Landscaped Surroundings'],
    unitMix: [
      { type: 'Small Retail Shop', size: '229 to 396 Sq. Ft. (Carpet)', price: 'Price on Request' },
      { type: 'Mid-Size Retail Shop', size: '350 to 554 Sq. Ft. (Carpet)', price: 'Price on Request' },
      { type: 'Large Retail Shop', size: '618 to 691 Sq. Ft. (Carpet)', price: 'Price on Request' }
    ],
    locationAdvantage: ['Sector 92, DLF Gardencity, Gurugram', 'NH 48 (Delhi–Jaipur Highway), 8 km', 'Dwarka Expressway (NPR), 7 km', 'IGI Airport, 36 km', 'IMT Manesar & DLF Corporate Greens, Nearby', 'Proposed Metro Line Under Planning']
  },
  {
    id: 'landmark-one',
    name: 'Landmark One',
    location: 'Sector 67, Golf Course Extn Road, Gurugram',
    priceRange: 'Starting ₹3 Cr onwards',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Under Construction',
    type: 'Grade A Corporate Office Tower',
    status: 'Available for Sale',
    category: 'Investment',
    subCategory: 'Commercial',
    segment: 'Corporate',
    image: '/images/landmark-one.jpg',
    developer: 'Landmark Group',
    rera: 'Registered with Haryana RERA',
    landArea: '5 Acres',
    description: "Landmark One is Gurugram's last great commercial address, a landmark Grade A office tower on Golf Course Extension Road, Sector 67, developed by Landmark Group with 25+ years of real estate excellence. Spanning 22 lakh sq. ft. across 5 acres, this Advanced Platinum LEED certified development offers flexible floor plates from boutique 2,000 sq. ft. suites to full floor expansions, 49 high speed elevators with a 10 second maximum wait time, 10 level dedicated parking, EV charging, ground floor retail & F&B, and intelligent building management. With investments starting from ₹3 Cr and seamless connectivity to NH 48, Sohna Road, SPR, and IGI Airport in under 30 minutes, Landmark One is positioned for strong capital appreciation and rental yield.",
    mapQuery: 'Landmark+One+Sector+67+Golf+Course+Extension+Road+Gurugram',
    highlights: ['Advanced Platinum LEED Certified, Institutional Grade', '"Gurugram\'s Last Great Commercial Address"', '22 Lakh Sq. Ft. Across 5 Acres', '49 High Speed Lifts, 10 Second Max Wait', 'Investments from ₹3 Cr Onwards', 'Flexible Units: 2,000 Sq. Ft. to Full Floor'],
    amenities: ['49 High Speed Elevators', 'Double Height Grand Entrance Lobby', '10 Level Dedicated Car Parking', 'EV Charging Infrastructure', '100% Power Backup', 'Centralised Air Conditioning', 'Ground Floor Retail & F&B', 'Intelligent Building Management System', '24x7 Smart Security & CCTV', 'Access Control System', 'Fire Fighting System'],
    unitMix: [
      { type: 'Boutique Office Suite', size: '2,000 Sq. Ft. onwards', price: 'Starting ₹3 Cr' },
      { type: 'Mid Size Office', size: 'Flexible Configurations', price: 'Price on Request' },
      { type: 'Full Floor', size: 'Large Format', price: 'Price on Request' }
    ],
    locationAdvantage: ['Sector 67, Golf Course Extension Road, Gurugram', 'Sector 55 to 56 Rapid Metro, Nearby', 'NH 48, Sohna Road & SPR, Well Connected', 'Cyber City & MG Road, Accessible', 'IGI Airport, Under 30 Minutes']
  },
  {
    id: 'emaar-ibc',
    name: 'Emaar India Business Centre',
    location: 'Sector 65, Golf Course Extn Road, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'Grade A Corporate Office Tower',
    status: 'Available for Sale',
    category: 'Investment',
    subCategory: 'Commercial',
    segment: 'Corporate',
    image: '/images/emaar-ibc.webp',
    developer: 'Emaar India',
    rera: 'Available on Request',
    landArea: 'Available on Request',
    description: "Emaar India Business Centre (IBC) is a landmark Grade A commercial investment asset on Golf Course Extension Road, Sector 65, Gurugram, developed by Emaar, one of the world's most respected real estate brands. Featuring twin premium towers with efficient large floor plates, a signature double height entrance canopy, and high end corporate amenities, this LEED certified development commands one of GCER's most recognisable addresses. With strong institutional quality construction, an established blue chip tenant profile, and Emaar's global pedigree backing the asset, IBC offers discerning investors stable rental yields and compelling long term capital appreciation.",
    mapQuery: 'Emaar+India+Business+Centre+Sector+65+Golf+Course+Extension+Road+Gurugram',
    highlights: ['Emaar Developed, Global Real Estate Pedigree', 'Twin Premium Towers on Golf Course Extn Road', 'LEED Certified, Institutional Investment Grade', 'Blue Chip Corporate Tenant Profile', 'Prominent GCER Address, Sector 65', 'Strong Rental Yield & Long Term Capital Appreciation'],
    amenities: ['High Speed Elevators', 'Signature Double Height Entrance Canopy', 'Central Air Conditioning', '100% Power Backup', 'Ample Basement Parking', 'Landscaped Common Areas', 'Food & Beverage Options', '24x7 Security & Access Control', 'Fire Fighting System', 'EV Charging Points'],
    unitMix: [
      { type: 'Partial Floor', size: 'Flexible Sizes', price: 'Price on Request' },
      { type: 'Full Floor', size: 'Large Format', price: 'Price on Request' },
      { type: 'Multi Floor Block', size: 'Multiple Sizes', price: 'Price on Request' }
    ],
    locationAdvantage: ['Sector 65, Golf Course Extension Road, Gurugram', 'Prime GCER Corporate Corridor', 'Sector 55 to 56 Rapid Metro, Nearby', 'IGI Airport, ~20 km', 'Proximity to Premium Residential & Hospitality']
  },
  {
    id: 'dlf-cybercity',
    name: 'DLF Cybercity',
    location: 'Cybercity, DLF Phase 2, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: '8,000 Sq. Ft.',
    possessionDate: 'Ready to Occupy',
    type: 'Premium Corporate Office Space',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Corporate',
    image: '/images/dlf-cybercity.png',
    developer: 'DLF Limited',
    rera: 'Available on Request',
    landArea: 'Cybercity Campus',
    description: "A rare 8,000 sq. ft. office space available for lease within DLF Cybercity, Gurugram's most prestigious and sought after corporate destination. Home to the world's leading MNCs, Fortune 500 companies, and global technology giants, DLF Cybercity offers an unmatched business ecosystem with world class infrastructure, seamless metro connectivity, and a vibrant F&B and lifestyle precinct at DLF CyberHub. The specific building and floor details are maintained in strict confidence to preserve the exclusivity of this opportunity, workspace viewing is available exclusively by appointment during a private site visit.",
    mapQuery: 'DLF+Cybercity+Phase+2+Gurugram',
    highlights: ['Premium 8,000 Sq. Ft. in DLF Cybercity', 'Gurugram\'s Most Prestigious Corporate Address', 'Home to Fortune 500 & Global MNC Headquarters', 'Seamless Metro Connectivity, Cybercity Station', 'DLF CyberHub, Dining & Lifestyle at Doorstep', 'Exclusive Opportunity, Site Visit by Appointment Only'],
    amenities: ['World Class Building Infrastructure', '100% Power Backup', 'Central Air Conditioning', 'High Speed Elevators', 'Ample Parking', 'DLF CyberHub F&B & Retail', 'Metro Station, Walking Distance', '24x7 Security & Access Control', 'Fire Fighting System', 'Landscaped Campus'],
    unitMix: [
      { type: 'Office Space', size: '8,000 Sq. Ft.', price: 'Price on Request' }
    ],
    locationAdvantage: ['DLF Cybercity, Phase 2, Gurugram', 'Cybercity Metro Station, Walking Distance', 'DLF CyberHub, At Doorstep', 'NH 48 & Golf Course Road, Well Connected', 'IGI Airport, 12 km']
  },
  {
    id: 'augusta-point',
    name: 'Augusta Point',
    location: 'Golf Course Road, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: '15,000 Sq. Ft.',
    possessionDate: 'Immediate',
    type: 'Grade A Corporate Office',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Corporate',
    image: '/images/augusta-point.jpg',
    developer: 'Welldone Group',
    rera: 'Available on Request',
    landArea: 'Available on Request',
    description: "Augusta Point is a premium Grade A commercial building on Golf Course Road, Sector 53, Gurugram, located 300 metres from the Sector 53-54 Rapid Metro Station. Offering 15,000 Sq. Ft. of BTS (Built-to-Suit) office space, it is ideal for mid-to-large corporates seeking a customised, high-specification workspace on Gurugram's most coveted office corridor.",
    mapQuery: 'Augusta+Point+Golf+Course+Road+Gurugram',
    highlights: ['BTS (Built-to-Suit) Space', '15,000 Sq. Ft. Available', 'Adjacent to Rapid Metro Station', 'Prime Golf Course Road Address', 'High-Specification Build', 'Immediate Fitout Access'],
    amenities: ['100% Power Backup', 'High-Speed Elevators', '24x7 Security', 'Covered Parking', 'Centralised Air Conditioning', 'Fire Safety Systems'],
    unitMix: [
      { type: 'BTS Office Space', size: '15,000 Sq. Ft.', price: 'Price on Request' }
    ],
    locationAdvantage: ['300 metres from Sector 53-54 Rapid Metro Station', 'Golf Course Road, Sector 53, Gurugram', 'DLF Phase 5 / Parsvnath Exotica neighbourhood', 'Premium residences, hotels, and restaurants nearby']
  },
  {
    id: 'tapasya-one',
    name: 'Tapasya One',
    location: 'Golf Course Road, Sector 53, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: '20,000 Sq. Ft.',
    possessionDate: 'Immediate',
    type: 'Grade A Corporate Office',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Corporate',
    image: '/images/tapasya-one.png',
    developer: 'Tapasya Projects Ltd.',
    rera: 'RERA-GRG-PROJ-301-2019',
    landArea: '2.5 Acres',
    description: "Tapasya One is a LEED Gold certified twin-tower commercial development on Golf Course Road, Sector 53, Gurugram, by Tapasya Projects Ltd. With 20,000 Sq. Ft. of bare shell office space immediately available, it offers a premium corporate address on Gurugram's most prestigious office corridor, with excellent metro connectivity and proximity to DLF Phase 5's business ecosystem.",
    mapQuery: 'Tapasya+One+Golf+Course+Road+Sector+53+Gurugram',
    highlights: ['LEED Gold Certified', '20,000 Sq. Ft. Bare Shell', 'Twin Tower Development', 'Immediate Availability', 'Golf Course Road Address', 'Sector 53-54 Metro Access'],
    amenities: ['100% Power Backup', 'High-Speed Elevators', 'Centralised HVAC', '24x7 Security', 'Ample Covered Parking', 'Fire Safety Systems', 'BMS Integrated'],
    unitMix: [
      { type: 'Bare Shell Office Space', size: '20,000 Sq. Ft.', price: 'Price on Request' }
    ],
    locationAdvantage: ['Golf Course Road, Sector 53, Gurugram', 'Adjacent to Sector 53-54 Rapid Metro Station', 'Within DLF Phase 5 business district', 'NH-48 accessible in under 15 minutes']
  },
  {
    id: 'palm-spring-plaza',
    name: 'Palm Spring Plaza',
    location: 'Golf Course Road, Sector 54, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: '2,700 to 15,000 Sq. Ft.',
    possessionDate: 'Available Now',
    type: 'Grade A Corporate Office',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Corporate',
    image: '/images/palm-spring-plaza.webp',
    developer: 'Emaar MGF Land Limited',
    rera: 'Available on Request',
    landArea: 'Available on Request',
    description: "Palm Spring Plaza is a 16-floor premium commercial development by Emaar MGF on Golf Course Road, Sector 54, Gurugram, 200 metres from the Sector 53-54 Rapid Metro Station. Offering fully furnished office spaces ranging from 2,700 to 15,000 Sq. Ft., it is ideal for start-ups, boutique firms, and large corporates seeking a move-in-ready, Grade A address on Gurugram's premier office corridor.",
    mapQuery: 'Palm+Spring+Plaza+Golf+Course+Road+Sector+54+Gurugram',
    highlights: ['Emaar MGF Development', 'Fully Furnished Offices', '2,700 to 15,000 Sq. Ft. Available', '16-Floor Commercial Tower', '200 metres from Metro Station', 'Move-In-Ready Fitout'],
    amenities: ['Fully Furnished', '100% Power Backup', 'High-Speed Elevators', 'Centralised Air Conditioning', '24x7 Security', 'Covered Parking', 'Food Court'],
    unitMix: [
      { type: 'Small Office Suite', size: '2,700 to 5,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Mid-Size Office', size: '5,000 to 10,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Large Office Space', size: '10,000 to 15,000 Sq. Ft.', price: 'Price on Request' }
    ],
    locationAdvantage: ['200 metres from Sector 53-54 Rapid Metro Station', 'Golf Course Road, Sector 54, Gurugram', 'Adjacent to DLF Phase 4 & 5', 'Close to Leela Ambience Hotel and retail F&B']
  },
  {
    id: 'ocus-technopolis',
    name: 'Ocus Technopolis',
    location: 'Golf Course Road, Sector 54, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: '9,400 Sq. Ft.',
    possessionDate: 'Immediate',
    type: 'Grade A Corporate Office',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Corporate',
    image: '/images/ocus-technopolis.png',
    developer: 'Ocus Skyscrapers Realty Ltd.',
    rera: 'Available on Request',
    landArea: 'Available on Request',
    description: "Ocus Technopolis is a distinguished Grade A commercial landmark on Golf Course Road, Sector 54, Gurugram, by Ocus Skyscrapers Realty. Featuring a dramatic 84-foot high atrium, it combines world-class architecture with fully furnished, plug-and-play office spaces. With 9,400 Sq. Ft. immediately available, it is ideal for technology, finance, and professional services firms seeking an iconic corporate address in central Gurugram.",
    mapQuery: 'Ocus+Technopolis+Golf+Course+Road+Sector+54+Gurugram',
    highlights: ['84 Ft. High Atrium', 'Fully Furnished', '9,400 Sq. Ft. Available', 'Immediate Possession', 'Golf Course Road Address', 'High-Specification Fitout'],
    amenities: ['Fully Furnished', '100% Power Backup', 'High-Speed Elevators', 'Centralised HVAC', '24x7 Security', 'Covered Parking', 'BMS Integrated', 'Fire Safety Systems'],
    unitMix: [
      { type: 'Furnished Office Space', size: '9,400 Sq. Ft.', price: 'Price on Request' }
    ],
    locationAdvantage: ['Golf Course Road, Sector 54, Gurugram', '0.5 km from Sector 53-54 Rapid Metro Station', 'Within DLF Phase 5 business corridor', 'Adjacent to premium retail and hospitality options']
  },
  {
    id: 'baani-the-address-one',
    name: 'Baani The Address One',
    location: 'Golf Course Road, Sector 56, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: '1,400 to 15,000 Sq. Ft.',
    possessionDate: 'Immediate',
    type: 'Grade A Corporate Office',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Corporate',
    image: '/images/baani-the-address-one.webp',
    developer: 'Baani Group',
    rera: 'Available on Request',
    landArea: '2,50,000 Sq. Ft. (Built-up)',
    description: "Baani The Address One is a premium commercial development by Baani Group on Golf Course Road, Sector 56, Gurugram, offering 2,50,000 Sq. Ft. of Grade A office space. With flexible unit sizes from 1,400 to 15,000 Sq. Ft. — in both furnished and bare shell configurations — it caters to start-ups, boutique firms, and large enterprises seeking a credible Golf Course Road address at competitive pricing.",
    mapQuery: 'Baani+The+Address+One+Golf+Course+Road+Sector+56+Gurugram',
    highlights: ['1,400 to 15,000 Sq. Ft. Available', 'Furnished & Bare Shell Options', 'Immediate Possession', 'Golf Course Road Address', '2,50,000 Sq. Ft. Complex', 'Flexible Unit Sizes'],
    amenities: ['Furnished & Bare Shell Options', '100% Power Backup', 'High-Speed Elevators', 'Centralised Air Conditioning', '24x7 Security', 'Ample Parking', 'Food Court', 'ATM & Retail'],
    unitMix: [
      { type: 'Small Suite (Furnished)', size: '1,400 to 5,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Mid-Size Office', size: '5,000 to 10,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Large Floor (Bare Shell)', size: '10,000 to 15,000 Sq. Ft.', price: 'Price on Request' }
    ],
    locationAdvantage: ['Golf Course Road, Sector 56, Gurugram', 'Vigyan Vihar neighbourhood', 'Close to Golf Course Extension Road junction', 'Nearby hospitality, retail, and banking']
  },
  {
    id: 'vipul-plaza',
    name: 'Vipul Plaza',
    location: 'MG Road, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: '5,000 Sq. Ft.',
    possessionDate: 'January 2027',
    type: 'Grade B+ Corporate Office',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Corporate',
    image: '/images/vipul-plaza.webp',
    developer: 'Vipul Group',
    rera: 'Available on Request',
    landArea: '3 Acres',
    description: "Vipul Plaza is a well-established commercial complex on MG Road, Gurugram, by Vipul Group across 3 acres. Offering 5,000 Sq. Ft. of bare shell office space available from January 2027, it provides an accessible corporate address at one of Gurugram's oldest and most connected commercial corridors, steps from the MG Road and Sikanderpur metro stations.",
    mapQuery: 'Vipul+Plaza+MG+Road+Gurugram',
    highlights: ['5,000 Sq. Ft. Bare Shell', 'Available January 2027', 'MG Road Location', 'Steps from Metro Stations', '3-Acre Complex', 'Established Commercial Corridor'],
    amenities: ['100% Power Backup', 'High-Speed Elevators', 'Centralised Air Conditioning', '24x7 Security', 'Covered Parking', 'Food Court', 'ATM & Retail'],
    unitMix: [
      { type: 'Bare Shell Office Space', size: '5,000 Sq. Ft.', price: 'Price on Request' }
    ],
    locationAdvantage: ['MG Road, Gurugram — Sikanderpur neighbourhood', 'Steps from MG Road Metro Station & Sikanderpur Metro', 'Adjacent to premium malls, restaurants, and hotels', 'NH-48 accessible within minutes']
  },
  {
    id: 'godrej-gcr',
    name: 'Godrej GCR',
    location: 'Golf Course Road, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: '12,000 Sq. Ft.',
    possessionDate: 'Ready to Occupy',
    type: 'Grade A Corporate Office Tower',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Corporate',
    image: '/images/godrej-gcr.jpg',
    developer: 'Godrej Ventures (Godrej Industries Group)',
    rera: 'Available on Request',
    landArea: '1.08 Million Sq. Ft. Total Built-Up',
    description: "Godrej GCR is a landmark Grade A office tower on Golf Course Road, Gurugram, one of the most prestigious commercial addresses in the NCR. Rising 22 floors with 4 basement levels, this 1.08 million sq. ft. development features 50,000 sq. ft. typical floor plates, a striking curved glass facade, and a 7.0m shaded canopy. Certified IGBC Platinum, WELL Gold, and ranked 1st in Asia with a 5 star GRESB rating, it sets the benchmark for sustainable, wellness focused corporate workspaces. On site amenities include North India's first Starbucks Reserve, an amphitheatre, crèche, pet care, eldercare, EV charging, and MERV 16 air filtration.",
    mapQuery: 'Godrej+GCR+Golf+Course+Road+Gurugram',
    highlights: ['IGBC Platinum & WELL Gold Certified', '5 Star GRESB to Ranked #1 in Asia', '22 Floor Tower to 1.08 Million Sq. Ft.', 'Typical Floor Plate: 50,000 Sq. Ft.', 'North India\'s First Starbucks Reserve On Site', 'Striking Curved Glass Facade, Aerodynamic Design'],
    amenities: ['High Speed Elevators', 'Striking Curved Glass Facade', '7.0m Shaded Canopy', 'MERV 16 Air Filtration System', 'EV Charging (20% of Parking)', 'North India\'s First Starbucks Reserve', 'Multiple Dining Options', 'Amphitheatre', 'Water Body Zones', 'Crèche, Pet Care & Eldercare', 'ATMs On Site', '4 Level Basement Parking', 'ISO 14001 EMS Certified'],
    unitMix: [
      { type: 'Office Suite', size: '12,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Partial Floor', size: 'Flexible', price: 'Price on Request' },
      { type: 'Full Floor', size: '50,000 Sq. Ft.', price: 'Price on Request' }
    ],
    locationAdvantage: ['Golf Course Road, Gurugram', 'Heart of Gurugram\'s Business District', 'Excellent Metro & Road Connectivity', 'Proximity to Premium Residential & Hospitality']
  },
  {
    id: 'vatika-first-india-place',
    name: 'Vatika First India Place',
    location: 'MG Road (Mehrauli Gurgaon Road), Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: '3,850 & 12,372 Sq. Ft.',
    possessionDate: 'Ready to Occupy',
    type: 'Grade A Commercial Office Complex',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Corporate',
    image: '/images/vatika-first-india-place.png',
    developer: 'Vatika Limited',
    rera: 'Available on Request',
    landArea: '1,71,000 Sq. Ft. Total Built-Up',
    description: "Vatika First India Place is Vatika Group's inaugural commercial landmark on MG Road (Mehrauli Gurgaon Road), Gurugram. Spanning 1,71,000 sq. ft. across three well planned blocks (A, B & C), it offers efficient floor plates of 10,000 to 17,000 sq. ft. with wide retail frontage, architectural finesse, and Vatika's hallmark high maintenance standards. Strategically located on one of Gurugram's most established commercial arterials, this consistently high occupancy development is a testament to enduring demand for quality workspace in the heart of the city.",
    mapQuery: 'Vatika+First+India+Place+MG+Road+Gurugram',
    highlights: ['Vatika Group\'s First Commercial Landmark on MG Road', '3 Blocks to 1,71,000 Sq. Ft. Total Built Up', 'Efficient Floor Plates: 10,000 to 17,000 Sq. Ft.', 'Wide Retail Frontage, Prominent MG Road Address', 'Consistently High Occupancy, Proven Demand', 'Architectural Finesse & High Maintenance Standards'],
    amenities: ['High Speed Elevators', 'Wide Retail Frontage', 'Three Block Configuration', 'Professional Building Services', 'High Maintenance Standards', '24x7 Security', 'Fire Fighting System'],
    unitMix: [
      { type: 'Bare Shell Office', size: '3,850 Sq. Ft.', price: 'Price on Request' },
      { type: 'Bare Shell Office', size: '12,372 Sq. Ft.', price: 'Price on Request' }
    ],
    locationAdvantage: ['MG Road (Mehrauli Gurgaon Road), Gurugram', 'Prime Central Gurugram Location', 'Excellent Connectivity to Delhi & NCR', 'Proximity to Retail, Hospitality & Business Hubs']
  },
  {
    id: 'vatika-business-park',
    name: 'Vatika Business Park',
    location: 'Sohna Road, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'Grade A Corporate Office Campus',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Corporate',
    image: '/images/vatika-business-park.jpg',
    developer: 'Vatika Limited',
    rera: 'Available on Request',
    landArea: 'Multi-Tower Campus',
    description: "Vatika Business Park is an established Grade A corporate campus on Sohna Road, Gurugram, home to approximately 11,000 professionals across three premium towers arranged around a signature one acre central piazza. Offering 9,27,000 sq. ft. of office and retail space with large floor plates of 20,000 to 42,000 sq. ft., the development features a double glazed facade, plush lobbies, a landscaped Bean Garden, health club, training rooms, and a vibrant F&B and retail precinct anchored by Starbucks, Chai Point, HDFC, Kotak, and more. Excellently connected via Sohna Road, NH 48, and Golf Course Extension Road.",
    mapQuery: 'Vatika+Business+Park+Sohna+Road+Gurugram',
    highlights: ['3 Towers to 9,27,000 Sq. Ft. Office & Retail', 'Floor Plates: 20,000 to 42,000 Sq. Ft.', '~11,000 Professionals, Thriving Corporate Community', '1 Acre Central Landscaped Piazza', 'Anchor Brands: Starbucks, HDFC, Kotak & More', 'Triple Road Access, Sohna Road, NH 48 & GCER'],
    amenities: ['High Speed Elevators', 'Plush Finished Lobbies', 'Double Glazed Facade', '1 Acre Central Piazza', 'Landscaped Bean Garden', 'Health Club', 'Training Rooms', 'Restaurants & Food Court', 'Starbucks, Chai Point & More', 'ATMs & Cafeteria', 'Corporate Retail Spaces', 'Fire Fighting System', '24x7 Security'],
    unitMix: [
      { type: 'Partial Floor', size: 'Up to 21,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Full Floor', size: '20,000 to 42,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Multi Floor Block', size: 'Multiple Sizes', price: 'Price on Request' }
    ],
    locationAdvantage: ['Sohna Road, Gurugram', 'NH 48, Easily Accessible', 'Golf Course Extension Road, Nearby', 'Proximity to Residential & Hospitality Hubs']
  },
  {
    id: 'vatika-professional-point',
    name: 'Vatika Professional Point',
    location: 'Golf Course Extn Road & Sohna Road Junction, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'Grade A Commercial Office Complex',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Corporate',
    image: '/images/vatika-professional-point.webp',
    developer: 'Vatika Limited',
    rera: 'Available on Request',
    landArea: '2.11 Acres',
    description: "Vatika Professional Point is a premium Grade A commercial office complex located at the strategic intersection of Golf Course Extension Road and Sohna Road, Gurugram. Designed by world renowned architects, this 14 floor tower offers 1,63,000 sq. ft. of office and retail space with efficient 12,000 sq. ft. floor plates, a double glazed facade, plush finished lobbies, 80% open landscaped surroundings, and three level basement parking. Walking distance from the proposed metro station, it combines prime connectivity with a sophisticated work environment crafted to Vatika's high maintenance standards.",
    mapQuery: 'Vatika+Professional+Point+Golf+Course+Extension+Road+Gurugram',
    highlights: ['14 Floor Grade A Office & Retail Complex', 'Efficient Floor Plates: 12,000 Sq. Ft.', 'Total Built Up: 1,63,000 Sq. Ft.', 'Double Glazed Facade, Abundant Natural Light', '80% Open Landscaped Campus', 'Walking Distance from Proposed Metro Station'],
    amenities: ['High Speed Elevators', 'Plush Finished Lobbies', 'Three Level Basement Parking', 'Visitor Parking', 'Double Glazed Facade', 'Landscaped Open Spaces', 'Efficient Planning Layouts', 'High Maintenance Standards', 'Fire Fighting System'],
    unitMix: [
      { type: 'Partial Floor', size: 'Up to 6,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Full Floor', size: '12,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Multi Floor Block', size: 'Multiple Sizes', price: 'Price on Request' }
    ],
    locationAdvantage: ['Golf Course Extension Road & Sohna Road Junction, Gurugram', 'Proposed Metro Station, Walking Distance', 'Dual Road Frontage, GCER & Sohna Road', 'Proximity to Residential & Retail Hubs']
  },
  {
    id: 'magnum-one-lease',
    name: 'Magnum One',
    location: 'Sector 37, Mathura Road, Faridabad',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'Grade A Commercial Office Building',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Corporate',
    image: '/images/magnum-one.avif',
    developer: 'Galaxy Magnum Group',
    rera: 'Available on Request',
    landArea: '1.65 Acres',
    description: "Magnum One is a futuristic Grade A commercial office development on Mathura Road, Sector 37, Faridabad, situated on the Delhi Mumbai Expressway link road within the Mohan Cooperative Area. Spanning approximately 2.6 lakh sq. ft. with floor plates of up to 22,000 sq. ft., this energy efficient building features a grand double height entrance lobby, 3 level basement parking, EV charging, valet parking, concierge service, restaurants, coffee shops, conference rooms, and landscaped sit outs. Walking distance from Badarpur Metro Station, Magnum One offers seamless connectivity to South Delhi, Jasola, and the NCR's arterial road network.",
    mapQuery: 'Magnum+One+Sector+37+Mathura+Road+Faridabad',
    highlights: ['Grade A Futuristic Commercial Design', '~2.6 Lakh Sq. Ft. of Office & Retail Space', 'Floor Plates: Up to 22,000 Sq. Ft.', 'Grand Double Height Entrance Lobby', 'Walking Distance from Badarpur Metro', 'Delhi Mumbai Expressway Link Road Frontage'],
    amenities: ['High Speed Elevators', 'Grand Double Height Lobby', '3 Level Basement Parking', 'Valet Parking & EV Charging', 'Concierge & Round the Clock Help Desk', 'Conference Rooms', 'Restaurants, Coffee Shops & Cafeteria', 'Car Showrooms, Banks & ATMs', 'Landscaped Courts, Sit Outs & Gazebos', 'Hi Tech Security System', 'Fire Fighting System'],
    unitMix: [
      { type: 'Small Office Suite', size: 'Flexible Small Format', price: 'Price on Request' },
      { type: 'Partial Floor', size: 'Up to 11,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Full Floor', size: 'Up to 22,000 Sq. Ft.', price: 'Price on Request' }
    ],
    locationAdvantage: ['Sector 37, Mathura Road, Faridabad', 'Badarpur Metro Station, Walking Distance', 'Mohan Co operative Industrial Estate, 300 m', 'Jasola, 6 km', 'Greater Kailash, 7.5 km', 'Connaught Place, 17.6 km']
  },
  {
    id: 'magnum-one-invest',
    name: 'Magnum One',
    location: 'Sector 37, Mathura Road, Faridabad',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'Grade A Commercial Office Building',
    status: 'Available for Sale',
    category: 'Investment',
    subCategory: 'Commercial',
    segment: 'Corporate',
    image: '/images/magnum-one.avif',
    developer: 'Galaxy Magnum Group',
    rera: 'Available on Request',
    landArea: '1.65 Acres',
    description: "Magnum One presents a strong commercial investment opportunity on Mathura Road, Sector 37, Faridabad, strategically located on the Delhi Mumbai Expressway link road with walking distance access to Badarpur Metro. This Grade A, energy efficient office building offers ~2.6 lakh sq. ft. of premium office and retail space with flexible floor plates up to 22,000 sq. ft., attracting a diverse corporate tenant base. Its proximity to South Delhi, the Mohan Cooperative Industrial Estate, and key NCR arterials makes it a value driven asset with solid rental income and long term appreciation potential.",
    mapQuery: 'Magnum+One+Sector+37+Mathura+Road+Faridabad',
    highlights: ['Metro Linked Asset, Badarpur Station Walking Distance', 'Grade A Office Building, ~2.6 Lakh Sq. Ft.', 'Delhi Mumbai Expressway Link Road Frontage', 'Flexible Units, Diversified Tenant Profile', 'South Delhi Proximity, Strong Occupier Demand', 'Energy Efficient Building, Long Term Cost Advantage'],
    amenities: ['High Speed Elevators', 'Grand Double Height Lobby', '3 Level Basement Parking', 'Valet Parking & EV Charging', 'Concierge & Round the Clock Help Desk', 'Conference Rooms', 'Restaurants, Coffee Shops & Cafeteria', 'Car Showrooms, Banks & ATMs', 'Landscaped Courts, Sit Outs & Gazebos', 'Hi Tech Security System', 'Fire Fighting System'],
    unitMix: [
      { type: 'Small Office Suite', size: 'Flexible Small Format', price: 'Price on Request' },
      { type: 'Partial Floor', size: 'Up to 11,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Full Floor', size: 'Up to 22,000 Sq. Ft.', price: 'Price on Request' }
    ],
    locationAdvantage: ['Sector 37, Mathura Road, Faridabad', 'Badarpur Metro Station, Walking Distance', 'Mohan Co operative Industrial Estate, 300 m', 'Jasola, 6 km', 'Greater Kailash, 7.5 km', 'Connaught Place, 17.6 km']
  },
  {
    id: 'magnum-global-park-lease',
    name: 'Magnum Global Park',
    location: 'Sector 58, Golf Course Extn Road, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'Grade A IT/ITES & Corporate Office Park',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Corporate',
    image: '/images/magnum-global-park.jpg',
    developer: 'Galaxy Magnum Group',
    rera: 'Available on Request',
    landArea: '6.5 Acres',
    description: "Magnum Global Park is a premium Grade A office park spread over 6.5 acres on Golf Course Extension Road, Sector 58, Gurugram. Offering approximately 1.1 million sq. ft. of IT/ITES and corporate office space, this IGBC Pre Certified Gold building features flexible floor plates of up to 50,000 sq. ft., a grand 30 ft. entrance lobby, 7 level car parking, concierge service, EV charging, and a fully automated building management system. With retail, food court, sit outs, and landscaped surroundings, Magnum Global Park delivers a complete, ready to occupy corporate campus just 1 km from the Rapid Metro.",
    mapQuery: 'Magnum+Global+Park+Sector+58+Golf+Course+Extension+Road+Gurugram',
    highlights: ['IGBC Pre Certified Gold Rated Building', '~1.1 Million Sq. Ft. IT/ITES & Office Space', 'Flexible Floor Plates: Up to 50,000 Sq. Ft.', '30 Ft. Grand Entrance Lobby', '7 Level Car Parking + Valet & Concierge', '1 km from Rapid Metro Station'],
    amenities: ['High Speed Elevators', '30 Ft. Grand Entrance Lobby', '7 Level Car Parking', 'Valet Parking', 'Concierge Service', 'EV Charging Stations', '100% Power Backup', 'Fully Automated BMS', 'Conference & Meeting Rooms', 'Food Court & Retail', 'Sit Outs, Gazebos & Water Bodies', 'Landscaped Surroundings', '24x7 Multi Layer Security', 'Fire Fighting System'],
    unitMix: [
      { type: 'Boutique Office Suite', size: 'Small Format', price: 'Price on Request' },
      { type: 'Partial Floor', size: 'Up to 25,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Full Floor', size: 'Up to 50,000 Sq. Ft.', price: 'Price on Request' }
    ],
    locationAdvantage: ['Sector 58, Golf Course Extension Road, Gurugram', 'Rapid Metro Station, 1 km', 'NH 48 & Cyber City, Well Connected', 'Proximity to MNCs & Corporate Houses', 'Healthcare, Hospitality & Education, Nearby']
  },
  {
    id: 'magnum-global-park-invest',
    name: 'Magnum Global Park',
    location: 'Sector 58, Golf Course Extn Road, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'Grade A IT/ITES & Corporate Office Park',
    status: 'Available for Sale',
    category: 'Investment',
    subCategory: 'Commercial',
    segment: 'Corporate',
    image: '/images/magnum-global-park.jpg',
    developer: 'Galaxy Magnum Group',
    rera: 'Available on Request',
    landArea: '6.5 Acres',
    description: "Magnum Global Park offers a compelling commercial investment opportunity on Golf Course Extension Road, Sector 58, Gurugram. This IGBC Pre Certified Gold rated office park spans ~1.1 million sq. ft. across 6.5 acres, with large, efficient floor plates of up to 50,000 sq. ft. ideal for attracting anchor corporate and IT/ITES tenants. A fully operational, ready to occupy development with premium amenities and metro proximity, it presents investors with strong rental income potential and long term value appreciation on one of Gurugram's most active commercial corridors.",
    mapQuery: 'Magnum+Global+Park+Sector+58+Golf+Course+Extension+Road+Gurugram',
    highlights: ['IGBC Pre Certified Gold, Institutional Investment Grade', '~1.1 Million Sq. Ft. Across 6.5 Acres', 'Floor Plates Up to 50,000 Sq. Ft., Anchor Tenant Ready', 'Ready to Occupy, Immediate Rental Income', 'Prime GCER Location, 1 km from Metro', 'Strong Demand from IT/ITES & MNC Occupiers'],
    amenities: ['High Speed Elevators', '30 Ft. Grand Entrance Lobby', '7 Level Car Parking', 'Valet Parking', 'Concierge Service', 'EV Charging Stations', '100% Power Backup', 'Fully Automated BMS', 'Conference & Meeting Rooms', 'Food Court & Retail', 'Sit Outs, Gazebos & Water Bodies', 'Landscaped Surroundings', '24x7 Multi Layer Security', 'Fire Fighting System'],
    unitMix: [
      { type: 'Boutique Office Suite', size: 'Small Format', price: 'Price on Request' },
      { type: 'Partial Floor', size: 'Up to 25,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Full Floor', size: 'Up to 50,000 Sq. Ft.', price: 'Price on Request' }
    ],
    locationAdvantage: ['Sector 58, Golf Course Extension Road, Gurugram', 'Rapid Metro Station, 1 km', 'NH 48 & Cyber City, Well Connected', 'Proximity to MNCs & Corporate Houses', 'Healthcare, Hospitality & Education, Nearby']
  },
  {
    id: 'dlf-corporate-greens-lease',
    name: 'DLF Corporate Greens',
    location: 'Sector 74A, Southern Peripheral Road, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'Grade A Corporate Office Campus',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Corporate',
    image: '/images/dlf-corporate-greens.jpg',
    developer: 'DLF Limited',
    rera: 'Available on Request',
    landArea: '25 Acres',
    description: "DLF Corporate Greens is a premium Grade A office campus spread across 25 acres on Southern Peripheral Road, Sector 74A, Gurugram. Comprising four advanced towers with 3.7+ million sq. ft. of office space, this LEED Gold certified development offers 1,100+ modern office units ranging from 1,600 to 3,500 sq. ft., ideal for businesses seeking flexible, customisable workspaces. With landscaped gardens, central air conditioning, fast elevators, conference rooms, cafes, and round the clock security, DLF Corporate Greens delivers a world class corporate environment with seamless access to NH 48, Dwarka Expressway, and Southern Peripheral Road.",
    mapQuery: 'DLF+Corporate+Greens+Sector+74A+Southern+Peripheral+Road+Gurugram',
    highlights: ['25 Acre LEED Gold Certified Campus', '4 Towers to 3.7+ Million Sq. Ft. Office Space', '1,100+ Modern Office Units', 'Unit Sizes: 1,600 to 3,500 Sq. Ft.', 'Central AC, Power Backup & 24/7 Security', 'Excellent Access, NH 48, Dwarka Expressway & SPR'],
    amenities: ['Fast Elevators', 'Ample Parking', '24/7 Security', '100% Power Backup', 'Central Air Conditioning', 'Conference Rooms', 'Gymnasium', 'Cafes & Restaurants', 'ATMs', 'Landscaped Gardens', 'Fire Fighting Systems', 'Maintenance Staff'],
    unitMix: [
      { type: 'Small Office Suite', size: '1,600 to 2,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Mid Size Office', size: '2,000 to 3,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Large Office Unit', size: '3,000 to 3,500 Sq. Ft.', price: 'Price on Request' }
    ],
    locationAdvantage: ['Sector 74A, Southern Peripheral Road, Gurugram', 'NH 48, Excellent Connectivity', 'Dwarka Expressway, Nearby', 'Proximity to South Delhi & Dwarka', 'Upcoming Metro Line Connectivity']
  },
  {
    id: 'dlf-corporate-greens-invest',
    name: 'DLF Corporate Greens',
    location: 'Sector 74A, Southern Peripheral Road, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'Grade A Corporate Office Campus',
    status: 'Available for Sale',
    category: 'Investment',
    subCategory: 'Commercial',
    segment: 'Corporate',
    image: '/images/dlf-corporate-greens.jpg',
    developer: 'DLF Limited',
    rera: 'Available on Request',
    landArea: '25 Acres',
    description: "DLF Corporate Greens presents a high value commercial investment opportunity on Southern Peripheral Road, Sector 74A, Gurugram. This LEED Gold certified, 25 acre campus by DLF, India's largest real estate developer, comprises four premium towers with 3.7+ million sq. ft. of income generating office space and 1,100+ tenanted units. The scale, DLF brand, and prime SPR location combine to offer investors stable rental income, strong occupancy, and long term capital appreciation in one of Gurugram's fastest growing corporate corridors.",
    mapQuery: 'DLF+Corporate+Greens+Sector+74A+Southern+Peripheral+Road+Gurugram',
    highlights: ['DLF Branded, India\'s Largest Real Estate Developer', 'LEED Gold Certified, 25 Acre Campus', '3.7+ Million Sq. Ft. Across 4 Premium Towers', '1,100+ Office Units, Diversified Income Stream', 'Prime SPR Location, Rapid Corridor Growth', 'Strong Occupancy & Long Term Capital Appreciation'],
    amenities: ['Fast Elevators', 'Ample Parking', '24/7 Security', '100% Power Backup', 'Central Air Conditioning', 'Conference Rooms', 'Gymnasium', 'Cafes & Restaurants', 'ATMs', 'Landscaped Gardens', 'Fire Fighting Systems', 'Maintenance Staff'],
    unitMix: [
      { type: 'Small Office Suite', size: '1,600 to 2,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Mid Size Office', size: '2,000 to 3,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Large Office Unit', size: '3,000 to 3,500 Sq. Ft.', price: 'Price on Request' }
    ],
    locationAdvantage: ['Sector 74A, Southern Peripheral Road, Gurugram', 'NH 48, Excellent Connectivity', 'Dwarka Expressway, Nearby', 'Proximity to South Delhi & Dwarka', 'Upcoming Metro Line Connectivity']
  },
  {
    id: 'aipl-business-club-lease',
    name: 'AIPL Business Club',
    location: 'Sector 62, Golf Course Extn Road, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'Grade A Corporate Office Complex',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Corporate',
    image: '/images/aipl-business-club.jpg',
    developer: 'Advance India Projects Limited (AIPL)',
    rera: '166 of 2017',
    landArea: '6,67,445 Sq. Ft. Total Built-Up',
    description: "AIPL Business Club is a fully operational, tenant rich Grade A office complex on Golf Course Extension Road, Sector 62, Gurugram. Designed by Morphogenesis, this LEED Gold & GRIHA 4 Star certified development offers highly flexible floor plates from 8,000 to 52,000 sq. ft., a 16,680 sq. ft. food court, infinity swimming pool, Fortis medical facility, EV charging, 6 level parking, and last mile metro connectivity. With anchor tenants including Deloitte, British Airways, Kuehne+Nagel, and Milliman, AIPL Business Club is a proven corporate destination on GCER.",
    mapQuery: 'AIPL+Business+Club+Sector+62+Golf+Course+Extension+Road+Gurugram',
    highlights: ['LEED Gold & GRIHA 4 Star Certified', 'Flexible Floor Plates: 8,000 to 52,000 Sq. Ft.', 'Anchor Tenants: Deloitte, British Airways & 20+ More', 'Infinity Swimming Pool & Fortis Medical Facility', 'Designed by Morphogenesis', '6 Level Parking + Last Mile Metro Connectivity'],
    amenities: ['High Speed Elevators', 'Double Height Entrance Lobby', 'Infinity Swimming Pool', 'Food Court (16,680 Sq. Ft.)', 'Fortis Medical Facility', 'EV Car Charging Points', '6 Level Parking (2B + 4 MLCP)', 'Shower Rooms & Driver Lounge', 'Prayer Room', 'Shuttle Service', 'Air Purification System', 'Landscape Terrace', 'CCTV & Multilevel Security', 'Fire Fighting System'],
    unitMix: [
      { type: 'Small Suite', size: '8,000 Sq. Ft. onwards', price: 'Price on Request' },
      { type: 'Partial Floor', size: 'Up to 26,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Full Floor', size: 'Up to 52,000 Sq. Ft.', price: 'Price on Request' }
    ],
    locationAdvantage: ['Sector 62, Golf Course Extension Road, Gurugram', 'Sector 55 to 56 Rapid Metro, 4.0 km', 'Artemis Hospital, 1.9 km', 'Imperia Mindspace, 20 m', 'Emaar Digihomes, 160 m']
  },
  {
    id: 'aipl-business-club-invest',
    name: 'AIPL Business Club',
    location: 'Sector 62, Golf Course Extn Road, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'Grade A Corporate Office Complex',
    status: 'Available for Sale',
    category: 'Investment',
    subCategory: 'Commercial',
    segment: 'Corporate',
    image: '/images/aipl-business-club.jpg',
    developer: 'Advance India Projects Limited (AIPL)',
    rera: '166 of 2017',
    landArea: '6,67,445 Sq. Ft. Total Built-Up',
    description: "AIPL Business Club offers a compelling commercial investment opportunity on Golf Course Extension Road, Sector 62, Gurugram. This LEED Gold & GRIHA 4 Star certified asset by Morphogenesis is a fully operational, income generating property with 20+ established tenants including Deloitte, British Airways, Kuehne+Nagel, and Milliman. With flexible floor plates of 8,000 to 52,000 sq. ft., premium amenities, and strong occupancy on one of Gurugram's premier corporate corridors, it delivers stable rental income and long term capital appreciation.",
    mapQuery: 'AIPL+Business+Club+Sector+62+Golf+Course+Extension+Road+Gurugram',
    highlights: ['Fully Operational, Immediate Rental Income', 'LEED Gold & GRIHA 4 Star Certified Asset', 'Anchor Tenants: Deloitte, British Airways, Kuehne+Nagel & More', 'Floor Plates: 8,000 to 52,000 Sq. Ft.', 'Total Built Up: ~6,67,445 Sq. Ft.', 'Strong Occupancy on GCER, Proven Demand'],
    amenities: ['High Speed Elevators', 'Double Height Entrance Lobby', 'Infinity Swimming Pool', 'Food Court (16,680 Sq. Ft.)', 'Fortis Medical Facility', 'EV Car Charging Points', '6 Level Parking (2B + 4 MLCP)', 'Shower Rooms & Driver Lounge', 'Prayer Room', 'Shuttle Service', 'Air Purification System', 'Landscape Terrace', 'CCTV & Multilevel Security', 'Fire Fighting System'],
    unitMix: [
      { type: 'Small Suite', size: '8,000 Sq. Ft. onwards', price: 'Price on Request' },
      { type: 'Partial Floor', size: 'Up to 26,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Full Floor', size: 'Up to 52,000 Sq. Ft.', price: 'Price on Request' }
    ],
    locationAdvantage: ['Sector 62, Golf Course Extension Road, Gurugram', 'Sector 55 to 56 Rapid Metro, 4.0 km', 'Artemis Hospital, 1.9 km', 'Imperia Mindspace, 20 m', 'Emaar Digihomes, 160 m']
  },
  {
    id: 'aipl-statement-lease',
    name: 'AIPL Statement',
    location: 'Sector 66, Golf Course Extn Road, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'Grade A Corporate Office Tower',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Corporate',
    image: '/images/aipl-statement.png',
    developer: 'Advance India Projects Limited (AIPL)',
    rera: 'GGM/404/136/2020/20',
    landArea: '4.42 Acres',
    description: "AIPL Statement is a landmark 32 floor Grade A office tower on Golf Course Extension Road, Sector 66, Gurugram. Designed by DPA Consultants (Singapore) and Design Forum International, this GRIHA 4 Star & LEED Platinum pre certified building offers floor plates of 24,000 to 30,000 sq. ft. from the 3rd to 32nd floor. Featuring a grand triple height entrance lobby with frameless glazing, 19 high speed destination control elevators, air purification with IAQ monitoring, four level basement parking, landscape terraces, and a food court, AIPL Statement defines corporate excellence at one of Gurugram's most sought after addresses.",
    mapQuery: 'AIPL+Statement+Sector+66+Golf+Course+Extension+Road+Gurugram',
    highlights: ['32 Floor GRIHA 4 Star & LEED Platinum Pre Certified Tower', 'Floor Plates: 24,000 to 30,000 Sq. Ft.', 'Grand Triple Height Entrance Lobby, Frameless Glazing', '19 High Speed Destination Control Elevators', 'Designed by DPA Consultants, Singapore', 'Four Level Basement Parking'],
    amenities: ['19 High Speed Destination Control Elevators', '100% Power Backup', 'Air Purification & IAQ Monitoring', 'Grand Triple Height Lobby', 'Landscape Terraces', 'Food Court', 'Four Level Basement Parking', 'CCTV & Multi Tier Security', 'Fire Fighting Systems', 'Soundproof Glazing'],
    unitMix: [
      { type: 'Partial Floor', size: '12,000 Sq. Ft. onwards', price: 'Price on Request' },
      { type: 'Full Floor', size: '24,000 to 30,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Multi Floor Block', size: 'Multiple Sizes', price: 'Price on Request' }
    ],
    locationAdvantage: ['Sector 66, Golf Course Extension Road, Gurugram', 'AIPL Joy Central, Nearby', 'Grand Hyatt, Nearby', 'Sector 55 to 56 Rapid Metro, 7.5 km', 'Huda City Centre Metro, 10.5 km', 'CK Birla Hospital & Medanta, Nearby']
  },
  {
    id: 'aipl-statement-invest',
    name: 'AIPL Statement',
    location: 'Sector 66, Golf Course Extn Road, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'Grade A Corporate Office Tower',
    status: 'Available for Sale',
    category: 'Investment',
    subCategory: 'Commercial',
    segment: 'Corporate',
    image: '/images/aipl-statement.png',
    developer: 'Advance India Projects Limited (AIPL)',
    rera: 'GGM/404/136/2020/20',
    landArea: '4.42 Acres',
    description: "AIPL Statement presents a rare commercial investment opportunity on Golf Course Extension Road, Sector 66, Gurugram. This 32 floor, GRIHA 4 Star & LEED Platinum pre certified Grade A office tower, designed by DPA Consultants (Singapore), spans 8,55,189 sq. ft. with large, efficient floor plates of 24,000 to 30,000 sq. ft. The asset combines iconic architecture, top tier sustainability credentials, and a prime GCER location to offer strong rental yields and exceptional long term capital appreciation for discerning investors.",
    mapQuery: 'AIPL+Statement+Sector+66+Golf+Course+Extension+Road+Gurugram',
    highlights: ['GRIHA 4 Star & LEED Platinum, Premium Investment Grade', 'Total Built Up: ~8,55,189 Sq. Ft.', 'Floor Plates: 24,000 to 30,000 Sq. Ft.', 'Iconic 32 Floor Landmark on GCER', 'Designed by DPA Consultants, Singapore', 'Strong Rental Yield & Capital Appreciation Potential'],
    amenities: ['19 High Speed Destination Control Elevators', '100% Power Backup', 'Air Purification & IAQ Monitoring', 'Grand Triple Height Lobby', 'Landscape Terraces', 'Food Court', 'Four Level Basement Parking', 'CCTV & Multi Tier Security', 'Fire Fighting Systems', 'Soundproof Glazing'],
    unitMix: [
      { type: 'Partial Floor', size: '12,000 Sq. Ft. onwards', price: 'Price on Request' },
      { type: 'Full Floor', size: '24,000 to 30,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Multi Floor Block', size: 'Multiple Sizes', price: 'Price on Request' }
    ],
    locationAdvantage: ['Sector 66, Golf Course Extension Road, Gurugram', 'AIPL Joy Central, Nearby', 'Grand Hyatt, Nearby', 'Sector 55 to 56 Rapid Metro, 7.5 km', 'Huda City Centre Metro, 10.5 km', 'CK Birla Hospital & Medanta, Nearby']
  },
  {
    id: 'aipl-autograph-lease',
    name: 'AIPL Autograph',
    location: 'Sector 66, Golf Course Extn Road, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'Grade A Corporate Office Building',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Corporate',
    image: '/images/aipl-autograph.jpg',
    developer: 'Advance India Projects Limited (AIPL)',
    rera: 'GGM/481/213/2021/49',
    landArea: '6.14 Acres',
    description: "AIPL Autograph offers Grade A corporate office spaces for lease on Golf Course Extension Road, Sector 66, Gurugram. Spread across 6.14 acres with flexible floor plates from 12,000 to 50,000 sq. ft., this IGBC Platinum pre certified green building features a spectacular triple height entrance lobby of ~15,000 sq. ft., destination control high speed elevators, co working spaces, a business lounge, EV charging, 4 level basement parking, air purification with IAQ monitoring, and a central plaza, offering a world class corporate address on Gurugram's premier office corridor.",
    mapQuery: 'AIPL+Autograph+Sector+66+Golf+Course+Extension+Road+Gurugram',
    highlights: ['IGBC Platinum Pre Certified Green Building', 'Triple Height Entrance Lobby (~15,000 Sq. Ft.)', 'Floor Plates: 12,000 to 50,000 Sq. Ft.', 'Destination Control High Speed Elevators', 'Co Working Space & Business Lounge', '4 Level Basement + Valet Parking'],
    amenities: ['High Speed Destination Control Elevators', '100% Power Backup', 'Central Air Conditioning', 'Air Purification & IAQ Monitoring', '4 Level Basement Parking', 'Valet Parking', 'EV Charging Points', 'Co Working Space', 'Business Lounge', 'Restaurants & Cafes', 'Central Plaza', 'CCTV & Multilevel Security'],
    unitMix: [
      { type: 'Partial Floor', size: '12,000 to 25,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Full Floor', size: '25,000 to 50,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Multi Floor Block', size: 'Multiple Sizes', price: 'Price on Request' }
    ],
    locationAdvantage: ['Sector 66, Golf Course Extension Road, Gurugram', 'AIPL Joy Central, 1.5 km', 'Sector 55 to 56 Rapid Metro, 5.6 km', 'CK Birla Hospital, 3.6 km', 'IGI Airport, 23.1 km']
  },
  {
    id: 'aipl-autograph-invest',
    name: 'AIPL Autograph',
    location: 'Sector 66, Golf Course Extn Road, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'Grade A Corporate Office Building',
    status: 'Available for Sale',
    category: 'Investment',
    subCategory: 'Commercial',
    segment: 'Corporate',
    image: '/images/aipl-autograph.jpg',
    developer: 'Advance India Projects Limited (AIPL)',
    rera: 'GGM/481/213/2021/49',
    landArea: '6.14 Acres',
    description: "AIPL Autograph presents a landmark commercial investment opportunity on Golf Course Extension Road, Sector 66, Gurugram. This IGBC Platinum pre certified Grade A office campus spans 6.14 acres with flexible floor plates from 12,000 to 50,000 sq. ft., offering strong rental income potential and long term capital appreciation. Backed by world class infrastructure, triple height lobby, destination control elevators, co working spaces, and a central plaza, it is an institutional quality asset positioned on Gurugram's most sought after corporate corridor.",
    mapQuery: 'AIPL+Autograph+Sector+66+Golf+Course+Extension+Road+Gurugram',
    highlights: ['IGBC Platinum Pre Certified, Premium Investment Grade', 'Floor Plates: 12,000 to 50,000 Sq. Ft.', 'Strong Rental Yield on Golf Course Extn Road', 'Anchor Grade Corporate Tenant Profile', 'Triple Height Lobby, Iconic Corporate Address', 'Long Term Capital Appreciation Potential'],
    amenities: ['High Speed Destination Control Elevators', '100% Power Backup', 'Central Air Conditioning', 'Air Purification & IAQ Monitoring', '4 Level Basement Parking', 'Valet Parking', 'EV Charging Points', 'Co Working Space', 'Business Lounge', 'Restaurants & Cafes', 'Central Plaza', 'CCTV & Multilevel Security'],
    unitMix: [
      { type: 'Partial Floor', size: '12,000 to 25,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Full Floor', size: '25,000 to 50,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Multi Floor Block', size: 'Multiple Sizes', price: 'Price on Request' }
    ],
    locationAdvantage: ['Sector 66, Golf Course Extension Road, Gurugram', 'AIPL Joy Central, 1.5 km', 'Sector 55 to 56 Rapid Metro, 5.6 km', 'CK Birla Hospital, 3.6 km', 'IGI Airport, 23.1 km']
  },
  {
    id: 'aipl-signature-lease',
    name: 'AIPL Signature',
    location: 'Sector 65, Golf Course Extn Road, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'Grade A Commercial Office Space',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Corporate',
    image: '/images/aipl-signature.png',
    developer: 'Advance India Projects Limited (AIPL)',
    rera: '183 of 2017',
    landArea: '4,98,532 Sq. Ft. Total',
    description: "AIPL Signature offers premium Grade A office spaces for lease on Golf Course Extension Road, Sector 65, Gurugram. This iconic 22 floor GRIHA 4 Star certified tower features efficient floor plates from 10,000 sq. ft., a double height reception lobby with concierge services, 12 high speed elevators, 5 level basement parking, air purification with IAQ monitoring, landscape terraces, a waterbody on the 5th floor, and EV charging, all with exclusive office entry from a 24 metre wide Sector Road.",
    mapQuery: 'AIPL+Signature+Sector+65+Golf+Course+Extension+Road+Gurugram',
    highlights: ['22 Floor GRIHA 4 Star Certified Tower', 'Floor Plates from 10,000 Sq. Ft.', 'Double Height Reception Lobby & Concierge', '12 High Speed Elevators', '5 Level Basement Parking + EV Charging', 'Air Purification with IAQ Monitoring'],
    amenities: ['12 High Speed Elevators', '100% Power Backup', 'Centralised Air Conditioning', 'Air Purification & IAQ Monitoring', '5 Level Basement Parking', 'EV Charging Points', 'Food Court & Restaurants', 'Landscape Terraces', 'Waterbody Feature (5th Floor)', 'CCTV & Boom Barrier Security'],
    unitMix: [
      { type: 'Partial Floor', size: '10,000 Sq. Ft. onwards', price: 'Price on Request' },
      { type: 'Full Floor', size: 'Multiple Sizes', price: 'Price on Request' },
      { type: 'Multi Floor Block', size: 'Multiple Sizes', price: 'Price on Request' }
    ],
    locationAdvantage: ['Sector 65, Golf Course Extension Road, Gurugram', 'AIPL Joy Gallery, 350 metres away', 'Sector 55 to 56 Rapid Metro, 5.6 km', '18+ hospitals nearby, CK Birla, Artemis, Medanta', '18+ schools, DPS, St. Xavier\'s, HDFC School']
  },
  {
    id: 'aipl-signature-invest',
    name: 'AIPL Signature',
    location: 'Sector 65, Golf Course Extn Road, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'Grade A Commercial Office Space',
    status: 'Available for Sale',
    category: 'Investment',
    subCategory: 'Commercial',
    segment: 'Corporate',
    image: '/images/aipl-signature.png',
    developer: 'Advance India Projects Limited (AIPL)',
    rera: '183 of 2017',
    landArea: '4,98,532 Sq. Ft. Total',
    description: "AIPL Signature presents a rare commercial investment opportunity on Golf Course Extension Road, Sector 65, Gurugram. This 22 floor, 4,98,532 sq. ft. GRIHA 4 Star certified Grade A office tower offers strong rental yield potential and long term capital appreciation backed by one of Gurugram's fastest growing corporate corridors. With efficient floor plates from 10,000 sq. ft., an aseismic structure, double glazed energy efficient façade, and premium grade infrastructure, it is an institutional quality asset designed for discerning investors.",
    mapQuery: 'AIPL+Signature+Sector+65+Golf+Course+Extension+Road+Gurugram',
    highlights: ['22 Floor GRIHA 4 Star Certified Tower', 'Total Complex: 4,98,532 Sq. Ft.', 'Strong Rental Yield Potential', 'Aseismic Structure with Double Glazed Façade', 'Anchor Grade Corporate Tenant Profile', 'Capital Appreciation on Golf Course Extn Road'],
    amenities: ['12 High Speed Elevators', '100% Power Backup', 'Centralised Air Conditioning', 'Air Purification & IAQ Monitoring', '5 Level Basement Parking', 'EV Charging Points', 'Food Court & Restaurants', 'Landscape Terraces', 'Waterbody Feature (5th Floor)', 'CCTV & Boom Barrier Security'],
    unitMix: [
      { type: 'Partial Floor', size: '10,000 Sq. Ft. onwards', price: 'Price on Request' },
      { type: 'Full Floor', size: 'Multiple Sizes', price: 'Price on Request' },
      { type: 'Multi Floor Block', size: 'Multiple Sizes', price: 'Price on Request' }
    ],
    locationAdvantage: ['Sector 65, Golf Course Extension Road, Gurugram', 'AIPL Joy Gallery, 350 metres away', 'Sector 55 to 56 Rapid Metro, 5.6 km', '18+ hospitals nearby, CK Birla, Artemis, Medanta', '18+ schools, DPS, St. Xavier\'s, HDFC School']
  },
  {
    id: 'vatika-inxt-city-centre',
    name: 'Vatika INXT City Centre',
    location: 'Sector 83, NH 48, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'Grade A Commercial Office Campus',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Retail',
    image: '/images/vatika-inxt-city-centre.webp',
    developer: 'Vatika Group',
    landArea: '550-Acre Township',
    description: "Vatika INXT City Centre is a LEED Gold certified Grade A commercial office campus in Sector 83, at the intersection of NH 48 and Dwarka Expressway, Gurugram, part of the 550 acre Vatika India Next township. Featuring six integrated ultramodern blocks with efficient floor plates of 16,000 to 26,000 sq. ft., it offers direct internal access to the Hyatt Regency Hotel, corporate retail including banks, ATMs, cafes, and a health club, multi level turnstile security, and a 25 minute signal free drive to IGI Airport.",
    mapQuery: 'Vatika+INXT+City+Centre+Sector+83+NH48+Gurugram',
    highlights: ['LEED Gold Certified Sustainable Campus', 'Floor Plates: 16,000 to 26,000 Sq. Ft.', 'Internal Access to Hyatt Regency Hotel', 'Corporate Retail, Banks, ATMs, Cafes, Health Club', 'Multi Level Security with Turnstile Systems', '25 Min Signal Free Drive to IGI Airport'],
    amenities: ['High Speed Elevators', 'Turnstile Security System', '100% Power Backup', 'Corporate Retail & Cafes', 'Health Club', 'Banks & ATMs', 'Ample Parking', 'Hyatt Regency Access', 'Expansive Plazas & Walkways', 'Differently abled Access'],
    unitMix: [
      { type: 'Partial Floor', size: '16,000 to 26,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Full Floor', size: '16,000 to 26,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Multi Floor Block', size: 'Multiple Sizes', price: 'Price on Request' }
    ],
    locationAdvantage: ['Sector 83, at NH 48 & Dwarka Expressway intersection', 'Part of 550 acre Vatika India Next township', 'Near proposed ISBT & Metro Hub', '25 minute signal free drive to IGI Airport', 'Adjacent to Hyatt Regency Hotel']
  },
  {
    id: 'vatika-one-on-one',
    name: 'Vatika One On One',
    location: 'Sector 16, NH 48, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'Grade A Commercial Office Campus',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Retail',
    image: '/images/vatika-one-on-one.webp',
    developer: 'Vatika Group',
    rera: '237 of 2017',
    landArea: '12 Acres',
    description: "Vatika One On One is a landmark Grade A commercial office campus on NH 48, Sector 16, Gurugram to spanning 2.3 million sq. ft. across 6 independent structures on 12 acres. Designed by Studio u+a, New York, with a 2 acre landscaped central piazza by HM White of New York, it is a 4 Star GRIHA certified sustainable campus featuring granite and natural stone facades, energy efficient performance glass, solar panels, LED lighting, zero water discharge systems, and 2,500 car parking. Adjacent to The Westin hotel and just 16 km from IGI Airport on a signal free drive.",
    mapQuery: 'Vatika+One+On+One+Sector+16+NH48+Gurugram',
    highlights: ['Designed by Studio u+a, New York', '2 Acre Central Piazza by HM White, New York', '4 Star GRIHA Certified Sustainable Campus', 'Solar Panels, LED Lighting & Zero Water Discharge', '2,500 Car Basement Parking', '16 km from IGI Airport, Signal Free Drive'],
    amenities: ['High Speed Elevators', 'Ground Floor Restaurants & Retail', '100% Power Backup', 'Advanced BMS', 'Solar Panels & LED Lighting', 'Zero Water Discharge System', 'Insulated Facades & Roofs', '2,500 Car Parking', 'Central Piazza', 'Differently abled Access'],
    unitMix: [
      { type: 'Partial Floor', size: 'Multiple Sizes', price: 'Price on Request' },
      { type: 'Full Floor', size: 'Multiple Sizes', price: 'Price on Request' },
      { type: 'Multi Floor Block', size: 'Multiple Sizes', price: 'Price on Request' }
    ],
    locationAdvantage: ['Sector 16, right on NH 48, Gurugram', 'Adjacent to The Westin Hotel', '16 km from IGI Airport, Signal Free Drive', 'Premium NH 48 corporate corridor', 'Excellent visibility and connectivity to Delhi & Manesar']
  },
  {
    id: 'elan-empire',
    name: 'Elan Empire',
    location: 'Sector 66, Golf Course Extn Road, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: 'Multiple Sizes Available',
    possessionDate: 'Ready to Occupy',
    type: 'Luxury Retail & Premium Office Spaces',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Retail',
    image: '/images/elan-empire.webp',
    developer: 'Elan City LLP',
    rera: '80/2023',
    landArea: '1.46 Acres',
    description: "Elan Empire is a premium mixed use commercial development on Golf Course Extension Road, Sector 66, Gurugram, bringing high end retail, exclusive office spaces, and premium F&B all under one roof. Designed by UHA and ARCOP, it features double height retail displays, aesthetically crafted large workspaces with casual and break out areas, a double height office lobby, and fine dining, all with direct access from Golf Course Extension Road.",
    mapQuery: 'Elan+Empire+Sector+66+Golf+Course+Extension+Road+Gurugram',
    highlights: ['Double Height High End Retail Displays', 'Premium Office Spaces with Break Out Areas', 'Double Height Office Lobby', 'Fine Dining & Multi Cuisine Food Court', 'Designed by UHA & ARCOP', 'Direct Access from Golf Course Extension Road'],
    amenities: ['High Speed Elevators', 'Double Height Lobby', '100% Power Backup', 'Centralised HVAC', 'Food Court & Fine Dining', 'Break Out Areas', 'CCTV Surveillance', 'Ample Parking', 'Differently abled Access'],
    unitMix: [
      { type: 'Retail Unit', size: 'Multiple Sizes', price: 'Price on Request' },
      { type: 'Office Space', size: 'Multiple Sizes', price: 'Price on Request' },
      { type: 'F&B / Restaurant', size: 'Multiple Sizes', price: 'Price on Request' }
    ],
    locationAdvantage: ['Sector 66, Golf Course Extension Road, Gurugram', '2 Minutes from Sohna Road', '5 Minutes from NH 8', 'Easy connectivity to IGI Airport & Golf Course Road', 'Dense premium residential catchment in Sector 66']
  },
  {
    id: 'aipl-masterpiece',
    name: 'AIPL Masterpiece',
    location: 'Golf Course Road, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'Price on Request',
    sizeRange: '6,000 to 40,000 Sq. Ft.',
    possessionDate: 'Ready to Occupy',
    type: 'Grade A Commercial Office',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Commercial',
    segment: 'Corporate',
    image: '/images/aipl-masterpiece.jpg',
    developer: 'Advance India Projects Limited (AIPL)',
    landArea: '3,14,000 Sq. Ft. Total',
    description: "AIPL Masterpiece is a landmark Grade A commercial development on Golf Course Road, Gurugram, designed by DP Architects (Singapore) and built to IGBC Platinum standards. Featuring an iconic energy efficient facade, a triple height atrium, Mitsubishi high speed access controlled elevators, and flexible office spaces from 6,000 to 40,000 Sq. Ft., it sets the benchmark for premium corporate leasing in Gurugram. Adjacent to the Sector 53 to 54 Rapid Metro Station, it offers unmatched connectivity for India's leading corporates.",
    mapQuery: 'AIPL+Masterpiece+Golf+Course+Road+Gurugram',
    highlights: ['IGBC Platinum Green Building', 'Designed by DP Architects, Singapore', 'Adjacent to Rapid Metro Station', 'Triple Height Entrance Atrium', 'Italian Marble Common Areas', 'Integrated BMS & Air Purification'],
    amenities: ['Mitsubishi High Speed Lifts', '100% Power Backup', 'Centralised HVAC', 'Integrated BMS', 'Air Purification System', 'Italian Marble Lobbies', '24x7 Alfresco Seating', '3 Tier CCTV Security', 'Handicap Accessible'],
    unitMix: [
      { type: 'Partial Floor', size: '6,000 to 15,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Full Floor', size: '15,000 to 40,000 Sq. Ft.', price: 'Price on Request' },
      { type: 'Multi Floor Block', size: '40,000+ Sq. Ft.', price: 'Price on Request' }
    ],
    locationAdvantage: ['Adjacent to Sector 53 to 54 Rapid Metro Station', "On Golf Course Road, Gurugram's premier corporate corridor", 'HUDA City Centre Metro, 6.4 km', 'NH8 to approx. 7 km', '15+ hospitals, schools, banks & shopping centres nearby']
  },
  {
    id: 'dlf-magnolias',
    name: 'DLF The Magnolias',
    location: 'Golf Course Road, Gurugram',
    priceRange: 'Price on Request',
    pricePerSqFt: 'On Request',
    sizeRange: '6,400 Sq. Ft.',
    possessionDate: 'Ready to Move',
    type: 'Ultra Luxury Residential',
    status: 'Available for Lease',
    category: 'Leasing',
    subCategory: 'Residential',
    image: '/images/dlf-magnolias.jpg',
    developer: 'DLF Ltd',
    description: "DLF The Magnolias, 6400 sq. ft. residence designed for space, privacy, golf course views, and a lifestyle that naturally stands apart. Because true luxury doesn't seek attention. It simply speaks for itself. Available for Lease. Book your private site visit today!",
    mapQuery: 'DLF+The+Magnolias+Golf+Course+Road+Gurugram',
    highlights: ['6,400 Sq. Ft. Residence', 'Golf Course Views', 'Private Viewings Only', 'Ultra Luxury 4 & 5 BHK'],
    amenities: ['Golf Course Access', 'Premium Clubhouse', 'Landscaped Gardens', '24x7 Security'],
    unitMix: [
      { type: '4 & 5 BHK', size: '6,400 Sq. Ft.', price: 'On Request' }
    ],
    locationAdvantage: ['On Golf Course Road', 'Prime DLF Golf Links Address', 'Established Luxury Neighbourhood']
  },
];

export const SERVICES: Service[] = [
  {
    title: 'Office Leasing',
    description: 'Curated Grade A office space across Gurgaon, matched to your team size, budget, and growth plans.',
    icon: <Briefcase className="w-8 h-8 text-lsr-gold" />,
    link: '/projects/leasing/commercial/corporate'
  },
  {
    title: 'Retail Leasing',
    description: 'High street and mall retail leasing in prime catchments, backed by footfall and trade mix analysis.',
    icon: <Store className="w-8 h-8 text-lsr-gold" />,
    link: '/projects/leasing/commercial/retail'
  },
  {
    title: 'Investment Advisory',
    description: 'Bespoke portfolio strategies based on risk appetite and IRR targets.',
    icon: <TrendingUp className="w-8 h-8 text-lsr-gold" />
  },
  {
    title: 'Market Research',
    description: 'Institutional grade reports on micro markets, price trends, and infrastructure.',
    icon: <BarChart3 className="w-8 h-8 text-lsr-gold" />
  },
  {
    title: 'Deal Structuring',
    description: 'Negotiation, legal due diligence, and financial structuring for complex transactions.',
    icon: <Handshake className="w-8 h-8 text-lsr-gold" />
  },
  {
    title: 'NRI Services',
    description: 'End to end management for global investors, from acquisition to exit.',
    icon: <Globe className="w-8 h-8 text-lsr-gold" />
  },
  {
    title: 'Inventory Sourcing',
    description: 'Off market and pre launch inventory sourced through our developer and broker network.',
    icon: <Search className="w-8 h-8 text-lsr-gold" />
  },
];

export const INSIGHTS: Insight[] = [
  {
    id: '1',
    title: 'Gurgaon Market Report Q3 2024',
    category: 'Market Analysis',
    date: 'Oct 15, 2024',
    summary: 'An in-depth look at price appreciation in the Dwarka Expressway corridor and rental yield shifts.',
    image: 'https://picsum.photos/id/342/800/600'
  },
  {
    id: '2',
    title: 'The Rise of Branded Residences',
    category: 'Trend Watch',
    date: 'Sep 28, 2024',
    summary: 'Why UHNIs are shifting capital towards service-integrated luxury assets like Westin Residences.',
    image: 'https://picsum.photos/id/433/800/600'
  },
  {
    id: '3',
    title: 'Infrastructure Impact: Clover Leaf',
    category: 'Infrastructure',
    date: 'Sep 10, 2024',
    summary: 'Analyzing the connectivity boost for SPR and NPR projects following the opening of the Clover Leaf.',
    image: 'https://picsum.photos/id/550/800/600'
  },
];

export const COMPANY_DETAILS = {
  address: "911, Magnum Global Park, Sector 58, Gurugram, India",
  phone: "+918448660818",
  email: "marketing@lsrrealty.com",
  founder: "Founder Name",
  tagline: "Gurgaon's Premier Real Estate Investment Advisory",
  subTagline: "Data-driven. Transparent. Institutional-quality.",
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'top-10-real-estate-companies-india-founders',
    title: 'Top 10 Real Estate Companies in India and Their Founders (2026 Guide)',
    excerpt: 'From Gautam Adani\'s Rs 52,400-crore real estate empire to Irfan Razack\'s Prestige Group — a fully researched guide to India\'s top 10 real estate developers and the visionaries who built them.',
    metaDescription: 'Discover the top 10 real estate companies in India by market value and brand recognition, their founders, landmark projects, and what drives each of them in 2026.',
    category: 'Market Intelligence',
    date: 'November 2026',
    dateISO: '2026-11-25',
    dateModifiedISO: '2026-11-25',
    readTime: '9 min read',
    image: '/images/IMG_4957.jpg',
    featured: true,
    published: false,
    content: `
<style>.prose h2{font-size:1.6rem;font-weight:700;color:#ffffff;margin:2.5rem 0 1rem;line-height:1.3}.prose h3{font-size:1.05rem;font-weight:600;color:#C6A667;margin:1.25rem 0 0.4rem}.prose p{color:#d1d5db;line-height:1.8;margin:0 0 1.25rem;text-align:justify}.prose a{color:#c9a54a;text-decoration:underline}.prose strong{color:#ffffff;font-weight:700}.prose table{width:100%;border-collapse:collapse;margin:2rem 0;font-size:0.85rem}.prose th{background:#1a1a1a;color:#C6A667;padding:10px 14px;text-align:left;border:1px solid #2a2a2a}.prose td{padding:10px 14px;border:1px solid #2a2a2a;color:#d1d5db;vertical-align:top}.prose tr:nth-child(even) td{background:#111111}</style>

<p>India's real estate sector is one of the fastest-growing industries in the world, contributing approximately 7.3% to the country's GDP and projected to reach USD 1 trillion by 2030. Behind the country's most iconic skylines, integrated townships, and commercial parks are a handful of developers whose vision, capital, and risk appetite built entire cities from scratch. This guide profiles the <strong>top 10 real estate companies in India</strong> by market capitalisation and brand recognition as of December 2026 — along with the founders and current leaders driving each organisation.</p>

<p>At LSR Realty, we work directly with several of these developers as an authorised channel partner in Gurugram. Understanding their founding philosophy, track record, and financial standing is core to the advisory we provide every HNI, UHNI, and NRI investor who trusts us with their real estate decisions.</p>

<h2>1. Adani Realty — Gautam Adani</h2>
<h3>Group Founded: 1988 | Real Estate Arm: Adani Realty | Status: Unlisted</h3>
<p>Adani Realty is India's most valuable unlisted real estate company, valued by Forbes India at Rs 52,400 crore in July 2025. It is the real estate division of the Adani Group — the infrastructure and energy conglomerate founded in 1988 by <strong>Gautam Adani</strong> in Ahmedabad. Born in 1962 into a Gujarati family, Adani started as a diamond sorter in Mumbai before moving into commodities trading and then ports. The Adani Group today spans ports, airports, power, green energy, FMCG, and media — and real estate is its newest, fastest-growing vertical.</p>
<p>Adani Realty has approximately 108 million sq ft under development across Mumbai, Ahmedabad, Pune, and Delhi NCR. Its most significant project is the <strong>Dharavi Redevelopment Project</strong> — one of the largest urban redevelopment undertakings in Asian history, covering 240 acres in central Mumbai. In Goregaon, Adani Properties signed a deal to redevelop Motilal Nagar valued at Rs 36,000 crore under the Maharashtra SRA scheme. A 10,000 crore integrated township near the upcoming Navi Mumbai International Airport in Panvel rounds out a pipeline that most listed peers cannot match in ambition.</p>

<h2>2. DLF Limited — Rajiv Singh (Founder: Chaudhary Raghvendra Singh)</h2>
<h3>Founded: 4 July 1946 | HQ: New Delhi &amp; Gurugram | Listed: NSE, BSE</h3>
<p>DLF Limited (Delhi Land and Finance) is <strong>India's largest listed real estate company by market capitalisation</strong> at approximately Rs 1.40 lakh crore. The company was founded on 4 July 1946 by <strong>Chaudhary Raghvendra Singh</strong>, who began by developing 22 urban colonies in Delhi. It was his son-in-law Kushal Pal Singh (K.P. Singh) who joined in 1979 and transformed DLF from a Delhi land developer into the architect of modern Gurugram. K.P. Singh's decision to acquire agricultural land south of Delhi and create DLF City, Cyber City, and the Golf Course Road corridor is arguably the most consequential single real estate bet in independent India's history.</p>
<p>K.P. Singh retired in 2020 at age 90 and was appointed Chairman Emeritus. His son <strong>Rajiv Singh</strong> is now Chairman, having led DLF through record housing sales in FY25 and a remuneration that rose 20% to Rs 44.06 crore in FY26 — a measure of the company's strong operational performance. DLF is LSR Realty's most prominent developer partner, with active projects including <a href="/#/projects/dlf-the-arbour">DLF The Arbour</a>, <a href="/#/projects/dlf-privana-south">DLF Privana South</a>, and DLF The Dahlias.</p>

<h2>3. Lodha Developers Limited — Mangal Prabhat Lodha</h2>
<h3>Founded: 1980 | HQ: Mumbai | Listed: NSE, BSE (2021)</h3>
<p><strong>Lodha Developers Limited</strong> (formerly Macrotech Developers) is India's largest real estate developer by annual revenue. The company was founded in 1980 by <strong>Mangal Prabhat Lodha</strong> — a lawyer from Rajasthan who relocated to Mumbai and built a residential development firm from scratch. Unusually, Mangal Prabhat Lodha also served as a Member of the Legislative Assembly (MLA) representing Mumbai's Malabar Hill constituency, combining business leadership with public service.</p>
<p>His sons Abhishek Lodha and Abhinandan Lodha joined in 2003, triggering exponential growth. <strong>Abhishek Lodha</strong>, as MD and CEO, led the company through its IPO in April 2021 (raising Rs 2,500 crore) and renamed it Lodha Developers Limited in June 2025. The company's landmark World One tower in Mumbai — 442 metres tall — and Palava City, a 4,000-acre integrated township, are among the most ambitious real estate projects in India's history. Lodha has since expanded into Pune, Delhi NCR, and London.</p>

<h2>4. Oberoi Realty — Vikas Oberoi</h2>
<h3>Incorporated: 1998 | HQ: Mumbai | Listed: NSE, BSE</h3>
<p>Oberoi Realty is one of India's most respected ultra-luxury developers, built by <strong>Vikas Oberoi</strong> — born in Mumbai in 1969 into a real estate family. His father Ranvir Oberoi was also a prominent Mumbai developer. Oberoi Constructions was incorporated in 1993; Oberoi Realty Limited was formally incorporated in 1998 and listed on the exchanges. Vikas Oberoi serves as Chairman and Managing Director.</p>
<p>His defining move came in 2002: acquiring the 60-acre Novartis campus in Goregaon, Mumbai, for Rs 107 crore when most observers considered it a risk. That tract became Oberoi Garden City — a landmark development housing Oberoi Exquisite, Commerz office towers, and Oberoi International School. His Three Sixty West project in Worli remains one of Mumbai's most expensive residential addresses. In 2024, Oberoi Realty announced its first entry into Gurugram with a 14.8-acre land acquisition in Sector 58, Golf Course Extension Road — the same corridor where LSR Realty operates.</p>

<h2>5. K Raheja Corp — Chandru Raheja</h2>
<h3>Founded: 1956 | HQ: Mumbai | 3 Listed Entities</h3>
<p>K Raheja Corp is one of India's oldest and most diversified real estate conglomerates. The group was founded in 1956 by <strong>Lachmandas Raheja</strong> in Mumbai. His son <strong>Chandru Raheja</strong> (born 1941) took full control following a family split in 1996 and built it into a multi-sector organisation with an estimated net worth of Rs 41,000 crore. Today the group is led by his sons <strong>Ravi Raheja and Neel Raheja</strong>, who serve as Group Presidents.</p>
<p>K Raheja Corp's portfolio is unusual in its breadth. It founded <strong>Shoppers Stop</strong> in 1991 — India's first large-format fashion retail chain — which is independently listed on NSE/BSE. Its commercial arm, <strong>Mindspace Business Parks REIT</strong>, is listed on NSE/BSE and owns a Grade A office portfolio in Hyderabad, Mumbai, and Pune. Its hospitality arm, <strong>Chalet Hotels</strong>, owns and operates JW Marriott Mumbai Sahar and multiple Westin and Marriott properties. Few Indian business families have simultaneously listed three separate companies in real estate, retail, and hospitality.</p>

<h2>6. The Phoenix Mills — Atul Ruia</h2>
<h3>Founded: 1905 | HQ: Mumbai | Listed: NSE, BSE</h3>
<p>Phoenix Mills has one of the most remarkable transformation stories in Indian business. The company was incorporated on 27 January 1905 as a cotton textile mill by <strong>Ramnarain Ruia</strong> — a Marwari industrialist who was also among the founders of Bank of India. For eight decades, Phoenix Mills was a functioning textile operation in Mumbai's Lower Parel, listed on the Bombay Stock Exchange in 1959.</p>
<p>In 1994, <strong>Atul Ruia</strong> took over the struggling mill and made a decision that would reshape Indian retail: convert the dying factory into a destination shopping complex. <strong>High Street Phoenix</strong> — Mumbai's first large-format mall — opened in Lower Parel in 1996, pioneering the organised retail real estate category in India. Atul Ruia later transitioned to Chairman; <strong>Shishir Shrivastava</strong> serves as Group MD and CEO. Phoenix now operates flagship Marketcity and Palladium malls across nine cities with more under development.</p>

<h2>7. Bagmane Group — Raja Bagmane</h2>
<h3>Founded: 1996 | HQ: Bengaluru | REIT IPO Filed</h3>
<p>Bagmane Group is India's most prominent commercial real estate developer outside the listed REIT space. Founded in 1996 by <strong>Raja Bagmane</strong> in Bengaluru, the group was among the earliest developers to build large-format dedicated technology parks in India. Its flagship Bagmane Tech Park — launched in C.V. Raman Nagar, Bengaluru in 2001–2002 — was one of the city's first IT parks and helped establish Bengaluru as Asia's technology capital. Raja Bagmane serves as Founder and Managing Director; his sons Aditya and Shashank Bagmane are directors and have taken on operational leadership.</p>
<p>As of 2025, the group operates approximately <strong>30 million sq ft of Grade A office space</strong> across 150+ acres in Bengaluru — a portfolio of Bagmane World Technology Centre (ORR), Bagmane Solarium City (Whitefield), and Bagmane Constellation. Raja Bagmane's personal wealth was estimated at Rs 19,650 crore on the Grohe-Hurun India Real Estate List 2024. The group has filed a Draft Red Herring Prospectus (DRHP) with SEBI for <strong>Bagmane Prime Office REIT</strong> — a Rs 4,000 crore IPO that will be one of India's most significant office REIT listings.</p>

<h2>8. Hiranandani Group — Dr. Niranjan Hiranandani &amp; Surendra Hiranandani</h2>
<h3>Founded: 1978 | HQ: Mumbai | Unlisted (Private)</h3>
<p>Hiranandani Group is one of India's most iconic real estate brands — an unlisted, family-controlled company that has shaped Mumbai's residential and commercial landscape more visibly than almost any other developer. The group was founded in 1978 by brothers <strong>Dr. Niranjan Hiranandani</strong> (born 1950) and <strong>Surendra Hiranandani</strong> in Mumbai. Dr. Niranjan Hiranandani is the more publicly prominent of the two and frequently represents the Indian real estate industry in government consultations.</p>
<p>The group's defining project is <strong>Hiranandani Gardens in Powai</strong>, Mumbai — a 250-acre master-planned township that began in 1989 and transformed a rocky, waterlogged tract on Mumbai's eastern fringe into one of the city's most coveted addresses. It features its own retail, schools, hospitals, temples, and commercial towers — a privately financed, privately delivered urban environment that influenced every major township developer that followed. The group has since built Hiranandani Fortune City in Thane (100+ acres), Hiranandani Parks in Chennai, and has diversified into logistics parks and data centres through Hiranandani Infrastructure.</p>

<h2>9. Godrej Properties — Gaurav Pandey (Founders: Ardeshir Godrej &amp; Pirojsha Burjorji Godrej)</h2>
<h3>Group Founded: 1897 | Real Estate Arm: 1990 | Listed: NSE, BSE (2010)</h3>
<p>Godrej Properties is the real estate arm of the <strong>Godrej Group</strong> — founded in 1897 by <strong>Ardeshir Godrej</strong> and his brother <strong>Pirojsha Burjorji Godrej</strong> in Mumbai, originally as a lock-making business. Over 125 years, the Godrej name has become one of the highest-trusted brand identities in India, spanning FMCG, appliances, aerospace, agri-business, and financial services.</p>
<p>Godrej Properties was incorporated in 1990 and listed on NSE/BSE in 2010 (raising USD 100 million). Pirojsha Adi Godrej — great-grandson of the founder — served as CEO from 2012 and is now Executive Chairman. <strong>Gaurav Pandey</strong> was appointed Managing Director and CEO effective 1 January 2023 and was reappointed for a further three-year term from 1 January 2026 — a signal of strong institutional confidence. Under their leadership, Godrej Properties has built one of the most geographically diversified portfolios among Indian developers, spanning Mumbai, Pune, Delhi NCR, Bengaluru, Chennai, and Hyderabad.</p>

<h2>10. Prestige Group — Irfan Razack</h2>
<h3>Founded: 1986 | HQ: Bengaluru | Listed: NSE, BSE</h3>
<p>Prestige Group is South India's largest real estate developer, with over 250 completed projects spanning residential, commercial, retail, and hospitality assets. The company was founded in 1986 by <strong>Razack Sattar</strong> in Bengaluru — building on a family entrepreneurial tradition that traces back to a fabric and tailoring shop Sattar opened on Commercial Street in 1950, still operating today as 'Prestige The Man Store.'</p>
<p><strong>Irfan Razack</strong>, Razack Sattar's eldest son, is Chairman and Managing Director of Prestige Estates Projects Ltd. It was his brother Rezwan Razack who initiated property trading in the mid-1980s, and Irfan who institutionalised the firm into a full-spectrum developer. Irfan is credited with creating Forum Koramangala (Bengaluru's first shopping mall) and The Collection (described as India's first luxury mall). A recipient of the Ernst &amp; Young Entrepreneur of the Year Award, he has since led Prestige's expansion into Mumbai (Prestige City, Mulund), Hyderabad, and Delhi NCR. Irfan Razack is widely regarded as one of India's most respected real estate leaders.</p>

<h2>Summary: Top 10 Real Estate Companies in India (December 2026)</h2>

<table>
<tr><th>Rank</th><th>Company</th><th>Founder</th><th>Est.</th><th>Current Leader</th><th>Exchange</th></tr>
<tr><td>1</td><td>Adani Realty</td><td>Gautam Adani</td><td>1988</td><td>Gautam Adani</td><td>Unlisted</td></tr>
<tr><td>2</td><td>DLF Limited</td><td>Chaudhary Raghvendra Singh</td><td>1946</td><td>Rajiv Singh (Chairman)</td><td>NSE, BSE</td></tr>
<tr><td>3</td><td>Lodha Developers</td><td>Mangal Prabhat Lodha</td><td>1980</td><td>Abhishek Lodha (CEO)</td><td>NSE, BSE</td></tr>
<tr><td>4</td><td>Oberoi Realty</td><td>Vikas Oberoi</td><td>1998</td><td>Vikas Oberoi (CMD)</td><td>NSE, BSE</td></tr>
<tr><td>5</td><td>K Raheja Corp</td><td>Lachmandas Raheja</td><td>1956</td><td>Ravi &amp; Neel Raheja</td><td>3 listed entities</td></tr>
<tr><td>6</td><td>Phoenix Mills</td><td>Ramnarain Ruia</td><td>1905</td><td>Atul Ruia (Chairman)</td><td>NSE, BSE</td></tr>
<tr><td>7</td><td>Bagmane Group</td><td>Raja Bagmane</td><td>1996</td><td>Raja Bagmane (MD)</td><td>REIT IPO filed</td></tr>
<tr><td>8</td><td>Hiranandani Group</td><td>Niranjan &amp; Surendra Hiranandani</td><td>1978</td><td>Dr. Niranjan Hiranandani</td><td>Unlisted</td></tr>
<tr><td>9</td><td>Godrej Properties</td><td>Ardeshir Godrej (1897)</td><td>1990</td><td>Gaurav Pandey (MD &amp; CEO)</td><td>NSE, BSE</td></tr>
<tr><td>10</td><td>Prestige Group</td><td>Razack Sattar</td><td>1986</td><td>Irfan Razack (CMD)</td><td>NSE, BSE</td></tr>
</table>

<h2>What India's Top Real Estate Founders Have in Common</h2>
<p>A close reading of these ten founding stories reveals a consistent pattern: each founder made a large, contrarian bet that the market had not yet validated. K.P. Singh built Gurugram when Delhi's establishment thought he was mad to look south. Mangal Prabhat Lodha built luxury apartments in Mumbai when the market was still entry-level. Irfan Razack built malls in Bengaluru before organised retail was an Indian concept. Atul Ruia tore down a working mill and replaced it with a shopping complex. Gautam Adani entered real estate when everyone knew him only for ports — and was immediately valued at Rs 52,400 crore.</p>
<p>The common thread is not capital. It is the willingness to build for a future market that does not yet exist, and the operational discipline to deliver quality consistently enough to build lasting brand trust. These ten companies collectively account for the majority of India's premium real estate supply and represent the gold standard of developer credibility for HNI, UHNI, and NRI investors.</p>
<p><strong>LSR Realty is an authorised channel partner for DLF's luxury residential portfolio in Gurugram</strong>, including <a href="/#/projects/dlf-the-arbour">DLF The Arbour</a>, <a href="/#/projects/dlf-privana-south">DLF Privana South</a>, and DLF The Dahlias. For site visits, pricing, and investment advisory on any project by India's top developers, contact LSR Realty at +91 8448660818 or visit lsrrealty.com.</p>
`,
  },
  {
    id: 'gurgaon-manesar-master-plan-2031-explained',
    title: 'Gurgaon Manesar Master Plan 2031 Explained: What Every Property Investor Needs to Know',
    excerpt: 'A plain-English guide to the Gurgaon Manesar Master Plan 2031, land use, transport corridors, and metro expansion, and what it means for property investors in Gurgaon and Gurugram.',
    metaDescription: 'Plain-English guide to Gurgaon Manesar Master Plan 2031: land use, transport corridors, metro expansion and what it means for property investment in Gurugram.',
    category: 'Market Intelligence',
    date: 'July 2026',
    dateISO: '2026-07-10',
    dateModifiedISO: '2026-11-25',
    readTime: '7 min read',
    image: '/images/sector-maps/gurgaon-manesar-master-plan-zoom.jpg',
    featured: false,
    published: true,
    content: `
<style>.prose h2{font-size:1.75rem;font-weight:700;color:#ffffff;margin:2.5rem 0 1rem;line-height:1.3}.prose p{color:#d1d5db;line-height:1.8;margin:0 0 1.25rem;text-align:justify}.prose a{color:#c9a54a;text-decoration:underline}.prose strong{color:#ffffff;font-weight:700}.prose figure{margin:1.5rem 0}.prose figcaption{text-align:center;font-size:.8rem;color:#6b7280;margin-top:.5rem}</style><p>Most conversations about buying property in Gurgaon start with a sector number and a price per square foot. They should start earlier. The Gurgaon Manesar Master Plan 2031 is the statutory land-use document that determines what can legally be built where across the entire Gurgaon Manesar Urban Complex. It answers a question that price alone cannot: is this location structurally positioned to appreciate, or is it a well-marketed project on the wrong side of a zoning boundary?</p>
<p>At LSR Realty, the Master Plan is one of the first documents we reference when evaluating any project, because capital appreciation in Gurgaon real estate is rarely accidental. It is almost always infrastructure-led, and infrastructure in Gurugram follows the Master Plan.</p><p>You can <a href="/maps/gurgaon-manesar-master-plan">view the complete, high-resolution Gurgaon Manesar Master Plan 2031 map and download it free from here</a>.</p>
<h2>What the Gurgaon Manesar Master Plan 2031 Actually Is</h2>
<p>The Gurgaon Manesar Master Plan 2031, formally the Gurgaon-Manesar Urban Complex Development Plan 2031, is prepared by the Department of Town and Country Planning (DTCP), Haryana. It is the government's official land-use blueprint designed to accommodate a projected population of approximately 42.5 lakh people by 2031.</p>
<p>The plan allocates land across residential, commercial, industrial, and public use zones, with over 13% of total land reserved for transport and communication infrastructure. Also referred to as the Gurugram Master Plan 2031 after the city's renaming, it covers both the Gurgaon municipal area and the Manesar industrial corridor, making it relevant to investors evaluating property from DLF Phase 1 and Golf Course Road through to the newer sectors along Dwarka Expressway and Southern Peripheral Road.</p>
<p>That transport allocation is not a footnote. It is the primary driver of which sectors in Gurgaon outperform over a ten-year investment horizon.</p>
<h2>Why Transport Corridors Drive Property Appreciation in Gurgaon</h2><figure><img src="/images/transport-corridors-property-appreciation-gurgaon.jpg" alt="Transport corridors driving property appreciation in Gurgaon: metro expansion, Dwarka Expressway, Golf Course Extension Road, Southern Peripheral Road and Sohna Road" loading="lazy" width="1600" height="900" /><figcaption>Gurgaon's key transport corridors and how each one shapes property appreciation across the city.</figcaption></figure>
<p>Land-use maps are static. Infrastructure timelines are what move property prices.</p>
<p><strong>Metro expansion.</strong> The plan includes routes connecting Huda City Centre to Cybercity, with proposed extensions toward Dwarka and connections to the Gurgaon-Manesar-Bawal Investment Region corridor. Each confirmed metro phase brings Old Gurgaon's established commercial districts closer to the newer residential corridors along Dwarka Expressway and SPR, expanding rental demand catchment and supporting capital appreciation in those sectors.</p>
<p><strong>Dwarka Expressway.</strong> Now substantially operational, Dwarka Expressway was designated a priority transport corridor from the Master Plan's earliest drafts. Property rates across sectors 88 to 113 have appreciated significantly, and residential projects along this corridor continue to attract strong HNI and NRI investor interest in 2025-26.</p>
<p><strong>Golf Course Extension Road and Southern Peripheral Road.</strong> Both were planned as secondary growth spines feeding off the original DLF-anchored Gurgaon core. GCER in particular has emerged as one of the highest-appreciation corridors in Gurgaon real estate over the last five years, with Grade A developers including DLF, Emaar, M3M, and Godrej anchoring the residential belt, with Oberoi Realty entering the corridor in recent times.</p>
<p><strong>Sohna Road.</strong> Positioned as a connecting corridor between the Golf Course Road belt and Sohna town, Sohna Road carries a mix of mid-market and premium residential projects benefiting from proximity to both the GCER residential belt and the SPR commercial corridor. Leading developers along the corridor include Central Park, Elan, Reach and more.</p>
<h2>How to Use the Master Plan When Evaluating a Property Investment in Gurgaon</h2>
<p><strong>Verify the land-use zoning of the specific sector, not the general area.</strong> Two adjacent sectors in Gurgaon can carry different designations. That difference determines what can legally be built next to your property, which affects long-term capital appreciation as much as daily liveability.</p>
<p><strong>Cross-reference the developer's timeline against the Master Plan's transport timeline.</strong> A residential project marketed on upcoming metro connectivity is only as valuable as the specific metro phase it depends on. Ask which phase, what the current GMDA construction status is, and what the realistic delivery window looks like.</p>
<p><strong>Weight legacy sectors and growth corridors differently.</strong> Sectors within DLF phases and along Golf Course Road are substantially built out. Their investment case rests on scarcity, brand legacy, and rental yield from established commercial demand. Sectors along Dwarka Expressway, Southern Peripheral Road, and the newer numbered sectors (79 and above) are still closing the gap to their planned infrastructure, which is where Master Plan timing has the most direct influence on Gurgaon property appreciation.</p>
<h2>What the Master Plan Means for Gurgaon Real Estate in 2025-26</h2>
<p>The Master Plan's 2031 horizon is now less than six years away. For property investors in Gurgaon, this creates a narrowing window in which infrastructure-led appreciation is still ahead of the price curve rather than already priced in.</p>
<p>RERA registration is a baseline filter for any serious Gurgaon property investment in 2025. The Master Plan tells you whether the location has structural tailwinds. RERA tells you whether the specific project is legally sound. Both checks are necessary; neither alone is sufficient.</p>
<h2>Conclusion</h2>
<p>The Gurgaon Manesar Master Plan 2031 is a public document, but most investors never read it. They rely on developer brochures that describe a location's future in the most optimistic possible terms. The Master Plan does something different: it tells you what the government has committed to building, where, and by when, which is the most reliable indicator of where Gurgaon real estate values are likely to move over a ten-year hold.</p>
<p>We use the Master Plan as the starting point for every location we advise on at LSR Realty. If you are evaluating a property investment in Gurgaon and want to understand what it says about a specific sector, our advisory team can walk you through the zoning and infrastructure timeline before you look at a single unit.</p>
`,
  },
  {
    id: 'golf-course-extension-road-vs-golf-course-road-gurgaon',
    title: 'Golf Course Extension Road vs Golf Course Road: Why GCER Is Gurgaon\'s New Golf Course Road',
    excerpt: 'A decade ago, Golf Course Extension Road was the consolation prize. One client bought there for ₹4.68 crore in 2021, that same property is valued at ₹17 crore today. We break down exactly why GCER is now Gurgaon\'s real investment address.',
    metaDescription: 'Golf Course Extension Road has overtaken GCR as Gurgaon\'s top investment address. One property: ₹4.68 Cr in 2021, now ₹17 Cr. LSR Realty explains why.',
    category: 'Location Guide',
    date: 'July 2026',
    dateISO: '2026-07-03',
    dateModifiedISO: '2026-11-25',
    readTime: '9 min read',
    image: '/images/gcer-8-lane-road.png',
    featured: true,
    published: true,
    content: `
<p>A decade ago, telling a Gurgaon buyer to look at Golf Course Extension Road instead of Golf Course Road got you laughed out of the room. GCER, as most brokers and buyers now call it, was the consolation prize: close enough to the real address to be convenient, cheap enough to justify the distance, but everyone knew it wasn't where the money actually lived.</p>

<br>
<p>That conversation is dead. One of our own clients bought a home on Golf Course Extension Road for <strong>₹4.68 crore in September 2021</strong>. Today, that same property is valued at close to <strong>₹17 crore</strong>, a gain of roughly <strong>263% in under five years</strong>. That's not an outlier we selected for shock value. It's the headline number for a corridor that has quietly outrun its older, more famous neighbor, and we'll break down exactly how later in this piece.</p>

<p>Drive down Golf Course Extension Road today, from where it splits off Golf Course Road near Sector 55/56, all the way through to where it meets Sohna Road and SPR, and you're not looking at a fallback option. You're looking at where Gurgaon real estate money actually wants to be right now.</p>

<br>
<h2>Golf Course Extension Road Property Rates: The Numbers Tell Their Own Story</h2>

<p>Here's the part that changes minds fastest: money.</p>

<p>Golf Course Road, the original address, still commands a premium. Plots there go anywhere from <strong>₹3.5 lakh to over ₹5 lakh per square yard</strong>, and it remains a magnet for buyers who want an established, settled luxury pocket. Nothing wrong with that. It earned its name over time.</p>

<br>
<p><strong>Ready to move in versus under construction: two different rate stories.</strong> Lumping every GCER transaction into one average hides what's actually happening, so it's worth separating the two. Homes that are ready to move in today, like Pioneer Araya, live since 2018, moved from around <strong>₹33,700 per square foot to about ₹34,500 per square foot</strong> through Q3 2025, a steady, single digit climb typical of completed inventory that carries no construction risk. Under construction and newly launched stock told a much sharper story. Pricing across the whole corridor for new launches moved from roughly <strong>₹24,855 per square foot in 2024 to nearly ₹37,899 per square foot in 2025</strong>, according to a joint report from India Sotheby's International Realty and CRE Matrix, the kind of jump you only see when fresh developer entries are actively repricing a corridor.</p>

<br>
<p><strong>Rental yields have kept pace, not lagged.</strong> Between 2020 and 2022, well before GCER was fashionable, several project pockets along the corridor were already generating rental yields in the <strong>5% to 7% range</strong>, noticeably ahead of Golf Course Road's more typical 3.5% to 4%. That gap has narrowed as GCER prices have caught up, but yields have held up rather than collapsed the way they usually do when capital values spike this fast, and that combination is what actually matters to an investor weighing income against appreciation.</p>

<br>
<p><strong>Case study: what ₹4.68 crore in 2021 looks like today.</strong> In September 2021, one of our clients purchased a unit at Pioneer Araya, Sector 62, for <strong>₹4.68 crore</strong>. As of mid 2026, comparable units in the same tower are valued at approximately <strong>₹17 crore</strong>. That's a gain of about <strong>₹12.3 crore, 263% in total</strong>, or a compounded annual return of roughly <strong>30% a year</strong> over a holding period of just under five years. For context, that's well above what averages across the corridor show for the same stretch of time, which tells you this specific project and layout outperformed even a genuinely hot market.</p>

<figure class="my-10">
  <img src="/images/gcr-roundabout.png" alt="Golf Course Road roundabout with Gurugram elevated metro aerial view Gurgaon connectivity" class="w-full rounded-sm object-cover" style="max-height:420px;object-position:center" draggable="false" oncontextmenu="return false" />
  <figcaption class="text-center text-xs text-gray-500 mt-3">Gurugram's rapid metro and expanding road network underpin the investment case for Golf Course Extension Road.</figcaption>
</figure>

<br>
<p><strong>It's not just Pioneer Araya, and it wouldn't be honest to suggest every GCER buyer did this well.</strong> Sector 62 as a whole has appreciated by roughly <strong>100% over the past five years</strong> according to market trackers, while several newer premium launches across GCER logged appreciation closer to <strong>30% to 35% over just the last two years</strong>. Anarock's H1 2025 NCR snapshot put weighted average capital values across Gurgaon's premium and luxury bands up <strong>8% to 12% year on year</strong> across the corridor. Depending on the specific project, launch timing, and unit type, a buyer entering GCER in the same window as our Pioneer Araya client could reasonably have seen anywhere from roughly 30% to over 100% in appreciation. The numbers above sit at the high end of that range, not the average, and we'd rather be upfront about that than let one exceptional case study imply it's typical.</p>

<p>When both capital value and rental yield are climbing together on the same stretch of road, that's not speculation. That's genuine demand outrunning supply, and it's the single biggest reason investors are shifting their attention toward Golf Course Extension Road Gurgaon over the older, more saturated address next door.</p>

<h2>Why Buyers Are Choosing Golf Course Extension Road Over Golf Course Road</h2>

<p>At LSR Realty, we've worked with enough GCER buyers over the last couple of years to know the switch isn't accidental. A few reasons keep coming up.</p>

<br>
<p><strong>Newer inventory, without the compromise.</strong> Golf Course Road plots were carved out years ago, and a lot of what's available now is either resale or built on layouts that feel dated by 2026 standards. Golf Course Extension Road, by contrast, is where developers like <strong>Sobha, DLF, Oberoi Realty, and Emaar</strong> are putting up their newest, most ambitious luxury residences. Sobha's first GCER launch, Sobha Crescent in Sector 63A, is already RERA registered, with 3 and 4BHK corner residences starting upward of ₹5.75 crore. Oberoi Realty picked GCER for its entire NCR debut: a ₹597 crore, 14.8 acre land acquisition in Sector 58 that's becoming Three Sixty North, with 4 and 5BHK residences starting at ₹19 crore. Emaar and DLF continue building out their own clusters along the same stretch. Think 3 and 4BHK configurations with actual study rooms, WFH nooks, and clubhouse amenities that weren't even a checklist item a decade ago. Sectors 61 through 67 on GCER, especially <strong>Sector 63A and Sector 66</strong>, have become the address of choice for exactly this reason.</p>

<figure class="my-10">
  <img src="/images/gcr-blog.png" alt="Gurugram rapid metro elevated track with city skyline Golf Course Extension Road connectivity" class="w-full rounded-sm object-cover" style="max-height:400px;object-position:center" draggable="false" oncontextmenu="return false" />
  <figcaption class="text-center text-xs text-gray-500 mt-3">Improved road and metro connectivity is closing the last gap between GCER and Gurgaon's core.</figcaption>
</figure>

<br>
<p><strong>Connectivity that finally matches the name.</strong> GCER links directly to <strong>NH48, Sohna Road, SPR, and Dwarka Expressway</strong>, and from there straight into Cyber City, Udyog Vihar, and onward to Delhi and IGI Airport. The Rapid Metro stop at Sector 55/56 already serves the Golf Course Extension Road belt, and the planned metro extension toward Vatika Chowk is closing one real gap. The piece most connectivity write ups leave out is Greater SPR. Today, getting from IGI Airport to GCER means routing via NH48 and then Golf Course Road before you actually reach the extension, a drive that runs close to 60 minutes even in reasonable traffic. Once Greater SPR's elevated corridor is fully operational, that same run drops to roughly <strong>25 minutes</strong>, slashing the overall time by almost half. For a corridor whose one lingering weakness was last mile connectivity without a car, that's the development that closes it.</p>

<br>
<p><strong>Social infrastructure that used to be Golf Course Road's exclusive edge.</strong> Schools like <strong>Shriram Millennium, Scottish High, and St. Xavier's</strong>, and hospitals such as <strong>CK Birla and Marengo Asia</strong>, are now firmly part of the Golf Course Extension Road ecosystem. Families relocating from Delhi, or moving back to India as NRIs, no longer have to choose between good schools for their kids and a good property investment in Gurgaon.</p>

<br>
<p><strong>Limited land supply pushing values up.</strong> Golf Course Road is largely built out. There isn't much fresh inventory left to launch there. GCER still has room to build, which is exactly why developers keep pouring capital in and why DLF itself has been picking up land parcels along the stretch for future projects. When the market leader starts buying where you're already invested, that's usually a signal worth paying attention to.</p>

<br><br><h2 style="font-size:1.25rem;font-weight:700">Conclusion</h2><br>

<p>Golf Course Extension Road isn't chasing Golf Course Road anymore. On the numbers that actually decide where money goes, capital growth, rental yield, new supply, and where the biggest developers are putting their own capital, GCER has already pulled level or moved ahead. The original address still carries the name, and it always will. But a name is not the same as momentum, and momentum is what builds wealth over the next five years, not the last fifteen.</p>

<br>
<p>Here's what we'd tell you if you were sitting across from us. The ₹4.68 crore to ₹17 crore story is real, but it's the ceiling, not the floor. Most buyers won't triple their money. What they can still get on GCER right now is a rare window: a corridor that's actively repricing upward, land that's genuinely running out, and infrastructure catching up to the address that hasn't been fully paid for in today's rates. Windows like that close quietly, usually right after everyone agrees they were obvious.</p>

<br>
<p>We could have written this the way most brokers do, with round numbers, zero caveats, and one lucky case study dressed up as the average. We didn't, because the whole point of advice is to be right, not to be loud. If you're weighing a move on Golf Course Extension Road, or anywhere across Gurgaon's luxury corridors, talk to us before you commit. We'll give you the version with the caveats left in. In this market, that's the only version worth acting on.</p>
`,
  },
  {
    id: 'gurgaon-commercial-market-2025',
    title: 'Why Gurgaon\'s Commercial Market Is Outperforming in 2025',
    excerpt: 'Grade A office absorption in Gurugram crossed record levels in the first half of 2025, driven by GCC expansion, flex space demand, and renewed multinational confidence. Here is what the data says for investors.',
    category: 'Market Intelligence',
    date: 'June 2025',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop',
    published: false,
    content: `<p>Placeholder content. Update with your article on Gurgaon's commercial market performance in 2025.</p>`,
  },
  {
    id: 'golf-course-extension-road-investor-guide',
    title: 'Golf Course Extension Road: The Investor\'s Location Guide',
    excerpt: 'From Sector 55 to Southern Peripheral Road, Golf Course Extension Road has emerged as Gurugram\'s most active premium residential and office corridor. We break down the micro market sector by sector.',
    category: 'Location Guide',
    date: 'May 2025',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?q=80&w=2070&auto=format&fit=crop',
    published: false,
    content: `<p>Placeholder content. Update with your Golf Course Extension Road location guide.</p>`,
  },
  {
    id: 'nri-real-estate-buying-guide-gurgaon',
    title: 'NRI Real Estate Buying Guide: Investing in Gurugram From Abroad',
    excerpt: 'Owning property in India as a Non Resident Indian involves FEMA compliance, repatriation planning, and power of attorney logistics. This guide walks through the complete process for Gurgaon-focused investments.',
    metaDescription: 'Complete guide for NRI investors buying property in Gurgaon: FEMA rules, NRE vs NRO funding, RERA checks, power of attorney, tax implications and repatriation.',
    category: 'NRI Advisory',
    date: 'July 2026',
    dateISO: '2026-07-25',
    dateModifiedISO: '2026-11-25',
    readTime: '11 min read',
    image: '/images/nri-real-estate-buying-guide-gurugram.png',
    published: true,
    content: `
<style>.prose h2{font-size:1.75rem;font-weight:700;color:#ffffff;margin:2.5rem 0 1rem;line-height:1.3}.prose h3{font-size:1.15rem;font-weight:600;color:#e5e7eb;margin:1.75rem 0 .75rem}.prose p{color:#d1d5db;line-height:1.8;margin:0 0 1.25rem;text-align:justify}.prose a{color:#c9a54a;text-decoration:underline}.prose strong{color:#ffffff;font-weight:700}.prose figure{margin:2rem 0}.prose figcaption{text-align:center;font-size:.8rem;color:#6b7280;margin-top:.5rem}.prose .tip{border-left:3px solid #C6A667;padding:1rem 1.5rem;margin:1.5rem 0;background:#111111}.prose .tip p{margin:0}.nri-faq{margin-top:3rem}.nri-faq-q{border:1px solid #1f1f1f;margin-bottom:.75rem;padding:1.25rem 1.5rem;background:#0d0d0d}.nri-faq-q h3{font-size:.95rem;font-weight:600;color:#C6A667;margin:0 0 .6rem;line-height:1.4}.nri-faq-q p{color:#d1d5db;line-height:1.75;margin:0;font-size:.92rem}</style>
<p>Every month, we field enquiries from NRI investors across the US, UK, UAE, Singapore, and Canada who want to buy property in Gurgaon. Most of them come with the same concern: they know Gurgaon is where they want to invest, but they are unsure how to do it from abroad without getting something wrong. That concern is sensible. Cross-border real estate is genuinely complicated, and India's regulatory framework around NRI property investment carries enough specific rules that a misstep can cost money, time, and sometimes both.</p>
<p>This guide is written for NRI investors who are serious about Gurgaon real estate and want to understand the complete process, starting from the FEMA rules that determine what you can buy, to the NRE account mechanics that determine how you fund it, to the power of attorney structures that let you close a deal while you are still in Singapore or Toronto. We have tried to be specific rather than generic. If you want platitudes, there are plenty of other places to find them.</p>
<h2>What NRIs Can Buy in India: The FEMA Framework</h2>
<figure><img src="/images/fema-framework-nri-property-india.png" alt="FEMA Foreign Exchange Management Act notebook with Constitution of India and gavel showing the legal framework for NRI property investment in India" loading="lazy" width="1456" height="819" style="width:100%;height:auto;border-radius:4px" /><figcaption>FEMA (Foreign Exchange Management Act) is the primary statute governing NRI property purchases in India, administered by the Reserve Bank of India.</figcaption></figure>
<p>The Foreign Exchange Management Act (FEMA) is the primary statute governing NRI property transactions in India. The Reserve Bank of India administers it, and the rules are cleaner than most NRI investors expect.</p>
<p>What you can buy freely. NRIs can purchase residential and commercial properties in India without RBI approval. Gurgaon's luxury apartments including DLF Privana, Emaar Serenity, the Elan and Godrej projects, along with Grade A office spaces and high street retail units across Golf Course Extension Road, Golf Course Road, and Dwarka Expressway are all open to NRI buyers on the same terms as resident Indians. There is no legal cap on how many properties an NRI can own in India. Repatriation rules (covered below) apply to the sale proceeds, but ownership itself is unrestricted.</p>
<p>What you cannot buy. Agricultural land, farmhouses, and plantation property are restricted under FEMA. This matters in Gurgaon's context because some land near Manesar and parts of the Sohna Road belt remains classified agricultural. Always verify land use zoning before proceeding, particularly for plotted development projects on the city's outskirts. This is one area where legal due diligence is non negotiable.</p>
<h2>How to Fund a Gurgaon Property Purchase From Abroad</h2>
<p>This is where most NRI transactions get complicated, and where getting the account structure right at the start saves significant friction later.</p>
<div class="tip"><p><strong>Critical structuring note:</strong> If you intend to repatriate your capital after a future sale, funds must enter India through NRE channels from the outset. NRO funded purchases face repatriation limits on exit that NRE funded purchases do not, and this is very difficult to reverse after the purchase is complete.</p></div>
<p><strong>A. NRE accounts (Non Resident External).</strong> Funded with money remitted from abroad. The principal and interest are fully repatriable, meaning you can bring the money back out of India at any time without limit. Interest on NRE deposits is also tax-free in India. These are the accounts you want to route your property purchase through if you care about clean repatriation on exit.</p>
<p><strong>B. NRO accounts (Non Resident Ordinary).</strong> Funded with income earned in India: rental income, dividends from Indian investments, or proceeds from a property sold in India. NRO funds are subject to Indian income tax and carry repatriation limits. NRIs can repatriate up to USD 1 million per financial year from NRO accounts, after paying applicable taxes and obtaining a CA certificate in Form 15CB.</p>
<p><strong>C. Foreign remittance.</strong> Under FEMA and RBI guidelines, NRIs can remit funds from abroad directly to an NRE savings account to fund a property purchase. All payments to the developer must come through normal banking channels: NEFT, RTGS, wire transfer, or demand drafts drawn on the NRE account. Cash payments are not permitted under FEMA for property transactions in India.</p>
<p><strong>D. NRI home loans.</strong> Most major Indian banks including HDFC, SBI, ICICI, and Axis offer NRI home loans for up to 80% of property value, with loan amounts up to ₹5 crore for salaried NRIs and higher for self-employed profiles. EMIs can be serviced from either the NRE or NRO account. Interest rates for NRI loans broadly track resident Indian rates, typically in the 8.5% to 9.5% range in 2026.</p>
<h2>Due Diligence: What to Verify Before Signing</h2>
<p>The single biggest risk in Gurgaon real estate, especially for NRI buyers, is signing into a project where the legal and regulatory standing has not been properly checked. Distance from the paperwork makes NRI buyers disproportionately vulnerable to this.</p>
<p>RERA registration. All residential projects in Haryana above a threshold size must be RERA registered under the Real Estate (Regulation and Development) Act, 2016. The RERA Haryana portal (harerait.org.in) is the authoritative source. Verify the project RERA number, check the registered carpet area against what the developer is quoting, and review the project's declared completion timeline. Projects without RERA registration are a serious red flag for NRI investors who cannot easily follow up in person if a delivery slips.</p>
<p>Title search. A clean title search through a qualified property lawyer verifies the chain of ownership, encumbrances, pending litigation, and whether the land use designation is consistent with what the developer is constructing. This is particularly important in newer Gurgaon sectors where land may still be in the process of being formally converted from agricultural to residential or commercial use under the Gurgaon Manesar <a href="/maps/gurgaon-manesar-master-plan">Master Plan 2031</a>.</p>
<p>Builder track record. DLF, Emaar, Godrej Properties, Sobha, and Elan all have substantive delivery records in Gurgaon that can be independently verified. Completion history matters: a developer who has delivered similar projects on time, with RERA occupancy certificates, represents a materially different risk profile than one relying on a high-profile brand name to paper over a thin delivery history.</p>
<p>RERA escrow compliance. Under RERA, 70% of buyer funds for any project must be held in an escrow account and used only for that specific project's construction. Verify that the builder buyer agreement references a project-specific RERA escrow account. This is the single most important structural protection NRI buyers have against a developer diverting funds.</p>
<h2>Power of Attorney: Closing a Deal Without Travelling to India</h2>
<p>Most NRI investors complete their Gurgaon property purchase without visiting India even once. This is entirely standard through a properly structured Power of Attorney (PoA).</p>
<p>A PoA authorises a trusted representative in India to sign documents, receive possession, manage payments, and handle property registration on your behalf. We recommend a specific PoA, limited to the named property and defined actions, with an expiry date, rather than a broad general PoA that creates risk if the relationship changes.</p>
<p>Executing a PoA from abroad. The PoA must be executed in the country where the NRI resides and then apostilled (for Hague Convention countries including the US, UK, Canada, Singapore, UAE, and Australia). For non Hague countries, the document is notarised and attested by the Indian consulate. Once in India, the PoA is typically registered with the local Sub Registrar's office before being used for property transactions.</p>
<p>Who should hold your PoA. A trusted family member resident in India is the most common choice. If no family member is available, LSR Realty can recommend experienced property attorneys in Gurgaon who handle NRI PoA assignments as a regular part of their practice.</p>
<h2>Tax Implications for NRI Property Investors</h2>
<p>Taxation is where NRI investors most frequently get caught off guard. The framework is manageable once you understand it, but the details matter.</p>
<figure><img src="/images/tax-implications-nri-property-investors.png" alt="Tax planning for NRI property investors in India covering TDS on sale, capital gains tax, DTAA benefits and repatriation via NRE and NRO accounts" loading="lazy" width="1456" height="816" style="width:100%;height:auto;border-radius:4px" /><figcaption>NRI tax planning essentials: TDS on property sale, capital gains tax, DTAA treaty benefits, and repatriation rules for NRE and NRO accounts.</figcaption></figure>
<p>TDS on resale purchases from NRI sellers. When buying a property from an NRI seller, the buyer must deduct TDS at 20% of the transaction value for long term capital gains, or 30% for short term gains. If you are purchasing a resale unit from an NRI seller, your legal advisor needs to handle this correctly or the transaction can generate compliance issues for both parties.</p>
<p>Rental income taxation. Rental income received by an NRI from an Indian property is taxable in India. The NRI can claim a standard 30% deduction on rent for maintenance costs, plus a deduction for property tax paid. Net rental income above the basic exemption is subject to Indian income tax. The tenant is required to deduct TDS at 31.2% on rent payments to NRI landlords. Many NRI landlords discover this only when their first rental payment arrives short.</p>
<p>Long term capital gains on sale. If you sell a Gurgaon property held for more than 24 months, LTCG tax at 20% applies on the indexed gain. You can defer this tax by reinvesting in another residential property under Section 54, or by investing the gain amount in capital gains bonds under Section 54EC (up to ₹50 lakh) within six months of the sale. Both options require planning before the sale, not after.</p>
<p>Double Taxation Avoidance Agreements (DTAA). India has DTAA treaties with the US, UK, UAE, Singapore, Canada, and most other major NRI hubs. These treaties prevent the same income from being taxed twice, once in India and once in your country of residence. A tax advisor with experience in both Indian and home country tax law is worth the fee if your holding period exceeds a few years or the amounts are significant.</p>
<p>Repatriation of sale proceeds. On sale of a property purchased through NRE funds, you can repatriate the full sale proceeds including principal and gains, without limit, after paying applicable LTCG tax. On sale of a property purchased through NRO funds, repatriation is capped at USD 1 million per financial year. Form 15CB (CA certificate) and Form 15CA filing are required before the bank processes the remittance.</p>
<h2>Rental Management While You Are Abroad</h2>
<p>A Gurgaon property generating rental income while you are in London or Dubai is an attractive proposition. In Gurgaon's premium residential belt covering Golf Course Extension Road, Golf Course Road, and Dwarka Expressway, rental yields for luxury 3 and 4 BHK apartments typically run between 3% and 5% of current market value per annum, with lease up periods of two to four weeks for well priced units in RERA compliant projects.</p>
<p>A property management agreement with a qualified local advisor covers tenant vetting, rent collection, maintenance coordination, and annual agreement renewal. Rental agreements in India are typically for 11 months (to avoid rent control applicability) and renewed annually. Rental income flows to your NRO account as Indian-sourced income, from where it can be reinvested in India or repatriated within the annual USD 1 million limit after tax deductions. LSR Realty manages tenant relationships and rental collections for several NRI client properties across the Golf Course Extension Road and Golf Course Road corridors.</p>
<h2>Common Mistakes NRI Investors Make</h2>
<p><strong>1. Routing purchase funds through NRO instead of NRE.</strong> If you intend to repatriate your capital after a sale, funds must come in through NRE channels at the outset. NRO funded purchases face repatriation limits on exit that NRE funded purchases do not. This is a structuring decision that is very difficult and sometimes impossible to reverse after the purchase is complete.</p>
<p><strong>2. Skipping the RERA verification.</strong> An agent who tells you RERA does not apply to a particular property, or that it is still being registered, is a warning sign. If a project is not RERA registered and it should be, you lose the statutory protections RERA provides: escrow protection on your funds, compensation rights for delivery delays, and a formal grievance mechanism. These protections exist precisely for buyers who cannot monitor construction from abroad.</p>
<p><strong>3. Using a broad or improperly attested PoA.</strong> A PoA executed without proper apostille or consular attestation can cause registration problems when the property is ready for possession. An inadequately scoped PoA can also expose you to decisions being made on your behalf that you did not intend to authorise. Get the PoA structure right at the beginning, not when possession is imminent.</p>
<p><strong>4. Overweighting developer marketing materials.</strong> Brochures are aspirational documents. Statutory filings such as the RERA registration certificate, the builder buyer agreement, the approved building plan, and occupancy certificates from the developer's previous projects are what determine your actual risk. The gap between a developer's marketing and their verified track record is where NRI investors get hurt most often, because an NRI who has not visited the site is dependent on what they are told rather than what they can verify in person.</p>
<h2>How LSR Realty's NRI Desk Works</h2>
<p>At LSR Realty, we have worked with NRI investors from the US, UK, UAE, Singapore, Canada, and Australia on Gurgaon real estate transactions. Our NRI Desk manages the complete process remotely: project shortlisting based on your investment criteria, RERA and legal due diligence, developer site visits and video walkthroughs for your review, developer negotiations, and coordination through to possession and registration. We work in advisory mode and our recommendations are driven by what we believe is the right investment for you, structured correctly for your tax and repatriation situation.</p>
<p>If you are an NRI evaluating a property investment in Gurgaon, the right starting point is a conversation about your budget, investment horizon, repatriation plans, and the account structure you intend to use. Everything else, the specific project, the sector, the unit type, follows from that. Visit our <a href="/#/services">NRI Advisory services page</a> or <a href="/#/contact">reach our NRI Desk</a> at marketing@lsrrealty.com or call +91 8448660818.</p>
<div class="nri-faq"><h2>Frequently Asked Questions: NRI Property Investment in Gurugram</h2>
<div class="nri-faq-q"><h3>Can NRIs buy property in India without visiting the country?</h3><p>Yes. NRIs can complete the entire property purchase process remotely through a properly structured Power of Attorney (PoA). The PoA is executed and apostilled in your country of residence, then registered in India, allowing a trusted representative to sign documents, make payments, and complete registration on your behalf. LSR Realty has handled transactions for NRI clients based in the US, UK, UAE, Singapore, Canada, and Australia without a single India visit required.</p></div>
<div class="nri-faq-q"><h3>What is the difference between NRE and NRO accounts for property purchase in India?</h3><p>An NRE (Non Resident External) account is funded with money remitted from abroad. The principal and interest are fully repatriable, meaning you can move the money back out of India without limit, and interest is tax-free in India. An NRO (Non Resident Ordinary) account is funded with India-sourced income such as rent or dividends. NRO funds carry a USD 1 million per year repatriation cap and are subject to Indian income tax. Route funds through NRE if clean repatriation on exit is a priority.</p></div>
<div class="nri-faq-q"><h3>Is RERA registration mandatory for NRI property investments in Gurugram?</h3><p>RERA registration is the developer's statutory obligation, not yours as a buyer. However, refuse to proceed with any project that is not RERA registered and should be. RERA gives you: 70% escrow protection on your funds; compensation rights for delivery delays; and a formal grievance mechanism. These protections are particularly important for NRI buyers who cannot monitor construction in person.</p></div>
<div class="nri-faq-q"><h3>How much TDS does an NRI pay when selling property in India?</h3><p>When an NRI sells property, the buyer must deduct TDS at 20% for long term capital gains (property held more than 24 months) or 30% for short term gains. The NRI seller also pays LTCG tax at 20% on the indexed gain. DTAA treaties with the US, UK, UAE, Singapore, and Canada may reduce the effective tax. Section 54 and Section 54EC allow LTCG deferral by reinvesting in a new residential property or capital gains bonds within specified timelines.</p></div>
<div class="nri-faq-q"><h3>What documents does an NRI need to buy property in India?</h3><p>Key documents include: passport and valid visa; PAN card (mandatory for property transactions above ₹50 lakh); NRE or NRO bank account details; OCI or PIO card if applicable; Power of Attorney (apostilled from your country of residence); address proof from your country of residence; and Form 60 if PAN is not yet available at time of booking. The Sub Registrar also requires proof that all payments were routed through NRE or NRO banking channels.</p></div>
<div class="nri-faq-q"><h3>How can NRIs repatriate money from a property sale in India?</h3><p>NRI sale-proceed repatriation depends on how the purchase was funded: NRE funded property allows full proceeds to be repatriated after paying LTCG tax; NRO funded property is capped at USD 1 million per financial year. A CA certificate in Form 15CB and Form 15CA filing are required before the bank releases the remittance. Plan the repatriation structure before the sale, not after, particularly if you intend to claim DTAA treaty benefits or defer LTCG under Section 54.</p></div></div>
`,
  },
  {
    id: 'office-vs-retail-gurgaon-asset-class',
    title: 'Office vs Retail: Which Asset Class Wins in Gurgaon\'s New Corridors',
    excerpt: 'As Dwarka Expressway matures and SPR sees fresh leasing activity, the debate between office and retail as an investment asset class is sharper than ever. We compare yields, tenant quality, and exit options.',
    category: 'Investment Advisory',
    date: 'March 2025',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2070&auto=format&fit=crop',
    published: false,
    content: `<p>Placeholder content. Update with your office vs retail asset class comparison for Gurgaon.</p>`,
  },
  {
    id: 'dlf-arbour-vs-dlf-privana-gurgaon',
    title: 'DLF Arbour vs DLF Privana South: Which Is the Better Investment in Gurgaon 2026?',
    excerpt: 'DLF Arbour at ₹23,500 per sqft vs DLF Privana South at ₹21,000 per sqft. Same developer, same corridor, very different investment propositions. Here is exactly how to decide.',
    metaDescription: 'DLF Arbour vs DLF Privana South: price, location, density and appreciation compared. LSR Realty advises on both. Find out which DLF project fits your 2026 investment strategy.',
    category: 'Investment Advisory',
    date: 'August 2026',
    dateISO: '2026-08-18',
    dateModifiedISO: '2026-11-25',
    readTime: '8 min read',
    image: '/images/IMG_4957.jpg',
    published: true,
    content: `
<h2>The Question Every Serious GCER Buyer Asks</h2>
<p>If your budget sits between ₹7.5 crore and ₹12 crore for a luxury 4 BHK on Golf Course Extension Road, two projects will almost certainly come up in every conversation: DLF The Arbour in Sector 63 and DLF Privana South in Sectors 76 to 77. Both are built by DLF. Both sit on 25-acre campuses on GCER. Both have clubhouses that most 5-star hotels could not match.</p>
<p>And yet they are fundamentally different investments with different risk profiles, different buyer journeys, and different appreciation trajectories. This is not a comparison where one project wins outright. The right answer depends on what you are trying to accomplish. LSR Realty is an authorised advisor for both. Here is our complete, unfiltered breakdown.</p>

<h2>At a Glance: The Key Numbers</h2>
<div style="overflow-x:auto;margin:1.5rem 0">
<table style="width:100%;border-collapse:collapse">
  <thead>
    <tr style="border-bottom:1px solid rgba(198,166,103,0.3)">
      <th style="text-align:left;padding:0.75rem 1rem;font-size:0.7rem;text-transform:uppercase;letter-spacing:0.12em;color:#C6A667;font-weight:600"></th>
      <th style="text-align:left;padding:0.75rem 1rem;font-size:0.7rem;text-transform:uppercase;letter-spacing:0.12em;color:#C6A667;font-weight:600">DLF The Arbour</th>
      <th style="text-align:left;padding:0.75rem 1rem;font-size:0.7rem;text-transform:uppercase;letter-spacing:0.12em;color:#C6A667;font-weight:600">DLF Privana South</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom:1px solid rgba(255,255,255,0.06)"><td style="padding:0.7rem 1rem;color:#9ca3af;font-size:0.85rem">Location</td><td style="padding:0.7rem 1rem;font-size:0.85rem">Sector 63, Golf Course Extension Road</td><td style="padding:0.7rem 1rem;font-size:0.85rem">Sectors 76 to 77, Golf Course Extension Road</td></tr>
    <tr style="border-bottom:1px solid rgba(255,255,255,0.06)"><td style="padding:0.7rem 1rem;color:#9ca3af;font-size:0.85rem">Type</td><td style="padding:0.7rem 1rem;font-size:0.85rem">Ultra Luxury Residential</td><td style="padding:0.7rem 1rem;font-size:0.85rem">Luxury Residential</td></tr>
    <tr style="border-bottom:1px solid rgba(255,255,255,0.06)"><td style="padding:0.7rem 1rem;color:#9ca3af;font-size:0.85rem">Status</td><td style="padding:0.7rem 1rem;font-size:0.85rem">Sold Out — Resale Only</td><td style="padding:0.7rem 1rem;font-size:0.85rem">Under Construction</td></tr>
    <tr style="border-bottom:1px solid rgba(255,255,255,0.06)"><td style="padding:0.7rem 1rem;color:#9ca3af;font-size:0.85rem">Price per Sq. Ft.</td><td style="padding:0.7rem 1rem;font-size:0.85rem">₹23,500 to ₹24,000</td><td style="padding:0.7rem 1rem;font-size:0.85rem">₹21,000</td></tr>
    <tr style="border-bottom:1px solid rgba(255,255,255,0.06)"><td style="padding:0.7rem 1rem;color:#9ca3af;font-size:0.85rem">Price (4 BHK)</td><td style="padding:0.7rem 1rem;font-size:0.85rem">₹9.3 Cr to ₹9.5 Cr</td><td style="padding:0.7rem 1rem;font-size:0.85rem">₹7.5 Cr onwards</td></tr>
    <tr style="border-bottom:1px solid rgba(255,255,255,0.06)"><td style="padding:0.7rem 1rem;color:#9ca3af;font-size:0.85rem">Unit Size</td><td style="padding:0.7rem 1rem;font-size:0.85rem">3,900+ Sq. Ft.</td><td style="padding:0.7rem 1rem;font-size:0.85rem">3,577 to 5,472 Sq. Ft.</td></tr>
    <tr style="border-bottom:1px solid rgba(255,255,255,0.06)"><td style="padding:0.7rem 1rem;color:#9ca3af;font-size:0.85rem">Towers / Floors</td><td style="padding:0.7rem 1rem;font-size:0.85rem">5 towers, G+38 floors</td><td style="padding:0.7rem 1rem;font-size:0.85rem">7 towers, G+40 floors</td></tr>
    <tr style="border-bottom:1px solid rgba(255,255,255,0.06)"><td style="padding:0.7rem 1rem;color:#9ca3af;font-size:0.85rem">Density</td><td style="padding:0.7rem 1rem;font-size:0.85rem">2 apartments per core</td><td style="padding:0.7rem 1rem;font-size:0.85rem">Standard high-rise</td></tr>
    <tr style="border-bottom:1px solid rgba(255,255,255,0.06)"><td style="padding:0.7rem 1rem;color:#9ca3af;font-size:0.85rem">Total Units</td><td style="padding:0.7rem 1rem;font-size:0.85rem">1,137</td><td style="padding:0.7rem 1rem;font-size:0.85rem">1,113</td></tr>
    <tr style="border-bottom:1px solid rgba(255,255,255,0.06)"><td style="padding:0.7rem 1rem;color:#9ca3af;font-size:0.85rem">Land Area</td><td style="padding:0.7rem 1rem;font-size:0.85rem">25 Acres</td><td style="padding:0.7rem 1rem;font-size:0.85rem">25 Acres</td></tr>
    <tr style="border-bottom:1px solid rgba(255,255,255,0.06)"><td style="padding:0.7rem 1rem;color:#9ca3af;font-size:0.85rem">RERA</td><td style="padding:0.7rem 1rem;font-size:0.85rem">GGM/671/403/2023/15</td><td style="padding:0.7rem 1rem;font-size:0.85rem">HARERA/GGM/772/504/2023/116</td></tr>
    <tr><td style="padding:0.7rem 1rem;color:#9ca3af;font-size:0.85rem">Possession</td><td style="padding:0.7rem 1rem;font-size:0.85rem">March 2030</td><td style="padding:0.7rem 1rem;font-size:0.85rem">July 2029</td></tr>
  </tbody>
</table>
</div>

<h2>Location: Sector 63 vs Sectors 76 to 77</h2>
<p>This is where the two projects diverge most meaningfully for an investor. DLF The Arbour sits in Sector 63, which is the heart of the established GCER corridor. It is minutes from the Rapid Metro, surrounded by operational Grade A commercial offices, and benefits from the same connectivity spine that has driven GCER prices since 2018. The micro-market around Sector 63 is saturated in the best sense: supply is exhausted, and the corridor is fully formed.</p>
<p>DLF Privana South in Sectors 76 to 77 is a different story. This is New Gurgaon, a stretch running toward NH 48 and the Manesar corridor. The Aravalli range forms its western skyline. It is not yet surrounded by the density of offices and retail that Sector 63 enjoys, but it has two structural advantages: direct access to NH 48, and an integrated township ecosystem that DLF is building out across multiple parcels in the Sectors 76 to 80 zone.</p>
<p>Sector 63 buys you a proven location. Sectors 76 to 77 buys you a growth story. Both are legitimate investment theses, but they require different conviction sets and different time horizons. For a full picture of how GCER has evolved as an investment corridor, see our <a href="/blog/golf-course-extension-road-vs-golf-course-road-gurgaon" style="color:#C6A667">GCER vs Golf Course Road analysis</a>.</p>

<h2>The Product: What You Are Actually Getting</h2>
<p>DLF The Arbour is classified as ultra-luxury residential, and the classification is justified. At just 2 apartments per core across 38 floors, The Arbour achieves a level of privacy that almost no other project in Gurgaon can claim. The 1.25 lakh square foot clubhouse, private elevator lobbies, and concierge service are not marketing language. They reflect the product reality of a project DLF designed for HNI buyers who have also owned at The Camellias or The Crest.</p>
<p>DLF Privana South is a luxury product, positioned one tier below ultra-luxury. It is not a compromise. The Aravalli views, integrated township infrastructure, forest trails, and wellness spa are genuine differentiators. But the density is higher, the privacy less extreme, and the product is designed for a buyer who wants a world-class home at a price point that does not demand the outlay of The Arbour.</p>
<p>If the tactile experience of the product is your primary consideration, The Arbour wins. If open views, air, and a sense of landscape matter more than low-density exclusivity, Privana South makes a strong argument.</p>

<h2>The Price: What You Are Actually Paying</h2>
<p>At ₹23,500 to ₹24,000 per sqft, DLF The Arbour on the resale market is priced at a meaningful premium over Privana South at ₹21,000 per sqft. On a per-unit basis, the 4 BHK in The Arbour starts at ₹9.3 crore versus ₹7.5 crore for Privana South. That is a ₹1.8 crore gap at entry, and it widens further when you consider Privana South's penthouse at ₹11.5 crore for 5,472 sqft against equivalent upper-floor Arbour units.</p>
<p>But the more important price question for an investor is not the sticker price. It is the price relative to where both projects are in their appreciation cycle. The Arbour on the resale market already reflects several years of price discovery. Clients who booked at launch are sitting on gains that in some cases exceed 100%. The resale buyer in 2026 is entering at a price that captures most of that appreciation.</p>
<p>Privana South is priced at ₹21,000 per sqft at an early construction stage. If the project delivers on time and sector-level infrastructure continues to develop, that price is likely to reflect meaningfully stronger appreciation by possession in July 2029.</p>

<h2>Resale vs New Delivery: The Risk Profile</h2>
<p>This is the most important structural difference between the two investments, and the one most buyers underweight.</p>
<p>DLF The Arbour is a resale transaction. The original buyer absorbed the developer delivery risk. You, as the resale buyer in 2026, are purchasing an essentially de-risked product: the project is built, RERA-registered, and the delivery timeline is known. The primary risks are the resale premium you pay and the liquidity of your specific tower and floor in a future sale.</p>
<p>DLF Privana South is a new purchase from DLF with possession expected in July 2029. This carries standard under-construction risk: construction timelines, market conditions between booking and delivery, and force majeure. DLF has a strong delivery track record in Gurgaon, which substantially mitigates this risk, but it does not eliminate it.</p>
<p>For investors with a capital preservation mandate, The Arbour resale is the lower-risk option. For investors comfortable with a 3-year construction horizon in exchange for potential appreciation, Privana South is the stronger play.</p>

<h2>Appreciation Potential: Where Is the Value Left?</h2>
<p>Honest answer: The Arbour has already run significantly. Clients who bought at launch are sitting on substantial gains. The resale buyer in 2026 enters at a price that reflects most of that appreciation. Future gains will be driven by broader GCER market movement, not project-specific price discovery. The Arbour is a mature asset.</p>
<p>Privana South still has a full appreciation cycle ahead. The Sectors 76 to 77 zone is not yet priced the way Sector 63 is. As infrastructure completes, as the DLF township fills in, and as possession approaches in 2029, the premium for Privana South should expand. There is more price upside embedded in Privana South at current levels than in The Arbour.</p>
<p>But upside always comes with time risk. The Arbour resale delivers a known, liquid asset today. Privana South delivers upside potential in exchange for a 3-year wait and construction execution risk.</p>

<h2>Who Should Buy DLF The Arbour</h2>
<ul>
<li>You are buying for end use and want to move in by 2030 with high certainty</li>
<li>Product quality and privacy at the ultra-luxury tier are non-negotiable for you</li>
<li>You prefer a formed, operational micro-market over a growth-stage location</li>
<li>You want a Gurgaon trophy asset with a liquid resale market behind it</li>
<li>Your budget is ₹9.3 crore to ₹9.5 crore and you are not price-sensitive within that range</li>
</ul>

<h2>Who Should Buy DLF Privana South</h2>
<ul>
<li>You are an investor with a 3-year horizon and want the strongest appreciation potential at current entry prices</li>
<li>Your budget starts at ₹7.5 crore and you want to maximise size and future value at that entry point</li>
<li>Aravalli views and open landscape matter to you as much as urban connectivity</li>
<li>You believe in the long-term growth story of Sectors 76 to 80 as DLF builds out its integrated township</li>
<li>You are comfortable with under-construction risk from a developer with DLF's track record in Gurgaon</li>
</ul>

<h2>The LSR Realty View</h2>
<p>We advise on both projects, and our honest position is that these two products are not really competing for the same buyer.</p>
<p>If you are buying for self-use in the next 2 to 3 years and product standard is your primary concern, DLF The Arbour is one of the best-built and most private luxury residential products in Gurgaon. The premium over Privana South is justified by the product difference, not only by brand.</p>
<p>If you are buying as an investment with a 3-year-plus horizon, DLF Privana South at ₹21,000 per sqft in an emerging sector with Aravalli views and DLF's township infrastructure behind it is the stronger appreciation play. The price gap between Privana South today and where it should trade at possession is real and not yet fully captured by the market.</p>
<p>Our recommendation is driven entirely by your objective. For end use with no price sensitivity: The Arbour. For capital appreciation over 3 years with managed construction risk: Privana South. Our advisory team can walk you through both in detail, including current resale inventory in The Arbour and available inventory in Privana South. <a href="/contact" style="color:#C6A667">Speak to an LSR Realty advisor here.</a></p>

<h2>Frequently Asked Questions</h2>
<h3>Is DLF Arbour better than DLF Privana South?</h3>
<p>Neither is objectively better. DLF The Arbour is the superior product in terms of privacy, density, and finish, and suits buyers prioritising end use and product quality. DLF Privana South offers stronger appreciation potential at a lower entry price and suits investors with a 3-year horizon. The right choice depends on your objective and timeline.</p>

<h3>What is the current resale price of DLF Arbour in Gurgaon?</h3>
<p>DLF The Arbour is currently trading on the resale market at ₹23,500 to ₹24,000 per sqft. A 4 BHK plus staff unit of 3,900 sqft is priced between ₹9.3 crore and ₹9.5 crore. The project is fully sold out from the developer; all purchases are through the resale market. Contact LSR Realty for verified resale inventory.</p>

<h3>What is the current price of DLF Privana South?</h3>
<p>DLF Privana South is currently priced at ₹21,000 per sqft. A 4 BHK of 3,577 sqft starts at ₹7.5 crore, and a penthouse of 5,472 sqft is priced at approximately ₹11.5 crore. The project is under construction with possession expected in July 2029 and is RERA-registered under HARERA/GGM/772/504/2023/116.</p>

<h3>Can I still buy DLF Arbour from the developer?</h3>
<p>No. DLF The Arbour is sold out at the developer level. All available units are through the resale market. LSR Realty can connect you with verified resale inventory across specific towers and preferred floors based on your requirements.</p>

<h3>Which DLF project has better resale value in Gurgaon?</h3>
<p>DLF The Arbour currently has a stronger established resale market given that it is a completed and delivered product with a track record. DLF Privana South's resale market will mature at and after possession in July 2029. For long-term resale value potential, both projects carry the DLF brand premium, but Privana South's appreciation from current prices has more room to grow before it is fully priced in.</p>
`,
  },
];
