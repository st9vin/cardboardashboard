import { useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend } from "recharts";

// ─── DATA ──────────────────────────────────────────────────────────────────
const RAW_DATA = [
  {"JC No":"23070525/01","Product Code":"RCPCR12BCRL","Customer Name":"RCP","Product Description":"CORRUGATED ROLL 130CMS WIDTH 2PLY","Sch.Qty":1000,"Ply":2,"Top":"Brown","Type":"DC","L":0,"W":1300,"H":0,"Sh Wdt":1300,"Sh. Ln":0,"Outs":1,"Weight":1.0},
  {"JC No":"23070694/01","Product Code":"RCPUP35BRSC","Customer Name":"RCP","Product Description":"UPC -580X580X720MM -5/B","Sch.Qty":300,"Ply":5,"Top":"Brown","Type":"RSC","L":580,"W":580,"H":720,"Sh Wdt":1300,"Sh. Ln":2360,"Outs":1,"Weight":2.276},
  {"JC No":"23080479/01","Product Code":"SOOMU13WRSC","Customer Name":"SHELL OMAN MARK","Product Description":"OTO MOTIV ULTIMATE 0W20 API SN PLUS 4X4LTRS","Sch.Qty":1200,"Ply":3,"Top":"White","Type":"RSC","L":407,"W":240,"H":305,"Sh Wdt":540,"Sh. Ln":1334,"Outs":3,"Weight":0.411},
  {"JC No":"23080481/01","Product Code":"SOMXP73WRSC","Customer Name":"SHELL OMAN MARK","Product Description":"MOPAR MAXPRO 5W-20 4X4LTRS","Sch.Qty":1200,"Ply":3,"Top":"White","Type":"RSC","L":407,"W":240,"H":305,"Sh Wdt":545,"Sh. Ln":1334,"Outs":3,"Weight":0.414},
  {"JC No":"23080504/01","Product Code":"GACCR12BROL","Customer Name":"GULF AGENCY CO","Product Description":"CORRUGATED ROLL WIDTH 145 CMS","Sch.Qty":1000,"Ply":2,"Top":"Brown","Type":"DC","L":0,"W":1450,"H":0,"Sh Wdt":1450,"Sh. Ln":0,"Outs":1,"Weight":1.0},
  {"JC No":"23080550/04","Product Code":"NDCBAU5BRSC","Customer Name":"THE NATIONAL DE","Product Description":"BAHAR AUTOMATIC 6X2.05KG POUCH","Sch.Qty":3000,"Ply":5,"Top":"Brown","Type":"RSC","L":360,"W":290,"H":376,"Sh Wdt":666,"Sh. Ln":1340,"Outs":2,"Weight":0.709},
  {"JC No":"23080557/01","Product Code":"OPIPCT3WRSC","Customer Name":"OMAN PLASTICS I","Product Description":"VEGETABLE ROLLS PRINTED 5/B-310X280X150MM","Sch.Qty":450,"Ply":5,"Top":"Brown","Type":"RSC","L":310,"W":280,"H":150,"Sh Wdt":430,"Sh. Ln":1220,"Outs":3,"Weight":0.389},
  {"JC No":"23080560/01","Product Code":"AGFPN15WRSN","Customer Name":"AL-GHADEER FARM","Product Description":"DATES CARTON 380X280X185MM PRINTED","Sch.Qty":1000,"Ply":5,"Top":"White","Type":"RSC","L":380,"W":280,"H":185,"Sh Wdt":465,"Sh. Ln":1355,"Outs":3,"Weight":0.513},
  {"JC No":"23080564/02","Product Code":"ZAMOB15BDCN","Customer Name":"ZAHRATH AL MAWA","Product Description":"ORANGE BOTTOM TRAY-290X190X140MM","Sch.Qty":5000,"Ply":5,"Top":"Brown","Type":"DC","L":290,"W":190,"H":140,"Sh Wdt":470,"Sh. Ln":995,"Outs":3,"Weight":0.18},
  {"JC No":"23080566/01","Product Code":"YATOC15BDCN","Customer Name":"YANBEEA","Product Description":"ORANGE BOTTOM TRAY-290X190X140MM","Sch.Qty":2000,"Ply":5,"Top":"Brown","Type":"DC","L":290,"W":190,"H":140,"Sh Wdt":470,"Sh. Ln":992,"Outs":3,"Weight":0.173},
  {"JC No":"23080580/02","Product Code":"AMTOC15BDCN","Customer Name":"AL MUDAN","Product Description":"ORANGE BOTTOM 290X190X140MM","Sch.Qty":3000,"Ply":5,"Top":"Brown","Type":"DC","L":290,"W":190,"H":140,"Sh Wdt":470,"Sh. Ln":992,"Outs":3,"Weight":0.173},
  {"JC No":"23080586/01","Product Code":"AKFOT25WDCN","Customer Name":"AL KABOORA  FAL","Product Description":"HANIYA FRESH ORANGE TRAY - 360X265X130MM","Sch.Qty":2000,"Ply":5,"Top":"White","Type":"DC","L":360,"W":265,"H":130,"Sh Wdt":940,"Sh. Ln":1082,"Outs":1,"Weight":0.396},
  {"JC No":"23080589/01","Product Code":"GREMN13WDCN","Customer Name":"GOLDEN RAIN EST","Product Description":"GOLDEN FRESH ORANGES (SMALL) TOP COVER","Sch.Qty":3000,"Ply":3,"Top":"White","Type":"DC","L":300,"W":200,"H":140,"Sh Wdt":480,"Sh. Ln":1037,"Outs":3,"Weight":0.114},
  {"JC No":"23080589/02","Product Code":"GREOC15BDCN","Customer Name":"GOLDEN RAIN EST","Product Description":"ORANGE BOTTOM TRAY- 290X190X140MM","Sch.Qty":3000,"Ply":5,"Top":"Brown","Type":"DC","L":290,"W":190,"H":140,"Sh Wdt":470,"Sh. Ln":992,"Outs":3,"Weight":0.18},
  {"JC No":"23080590/01","Product Code":"AAIAO35WBTB","Customer Name":"AL-AMAL","Product Description":"AL AHLIYA FRESH ORANGES-SMALL-MAJENTA (TOP)","Sch.Qty":5000,"Ply":3,"Top":"White","Type":"DC","L":300,"W":200,"H":140,"Sh Wdt":480,"Sh. Ln":1032,"Outs":3,"Weight":0.114},
  {"JC No":"23080590/02","Product Code":"MAAOC15BDCN","Customer Name":"AL-AMAL","Product Description":"ORANGE BOTTOM TRAY 290X190X140MM","Sch.Qty":5000,"Ply":5,"Top":"Brown","Type":"DC","L":290,"W":190,"H":140,"Sh Wdt":470,"Sh. Ln":995,"Outs":3,"Weight":0.18},
  {"JC No":"23080592/01","Product Code":"AJABO5WDCN","Customer Name":"AL JABALI TRADI","Product Description":"AL JABALI FRESH CITRUS TRAY (ORANGE) - 330X245X130MM","Sch.Qty":2000,"Ply":5,"Top":"White","Type":"DC","L":330,"W":245,"H":130,"Sh Wdt":930,"Sh. Ln":1025,"Outs":1,"Weight":0.371},
  {"JC No":"23080596/01","Product Code":"KAJVTB3WRSC","Customer Name":"KHAIRAT","Product Description":"VEGETABLE BAGS ON ROLL 1.5KGX4ROLLS-320X265X160MM","Sch.Qty":12000,"Ply":3,"Top":"White","Type":"RSC","L":320,"W":265,"H":160,"Sh Wdt":425,"Sh. Ln":1210,"Outs":3,"Weight":0.268},
  {"JC No":"23080601/01","Product Code":"NHICR12BRLL","Customer Name":"NATIONAL HEATER","Product Description":"CORRUGATED ROLL 1650CM WIDTH-0324CORRO2PLY","Sch.Qty":150,"Ply":2,"Top":"Brown","Type":"DC","L":0,"W":1500,"H":0,"Sh Wdt":1500,"Sh. Ln":0,"Outs":1,"Weight":1.0},
  {"JC No":"23080602/05","Product Code":"ASFCHU3RSC","Customer Name":"AL SALLAN FOOD","Product Description":"CBB BRIT GOODDAY CHUNKIES 24X82G - 325447","Sch.Qty":3200,"Ply":3,"Top":"Brown","Type":"RSC","L":334,"W":311,"H":242,"Sh Wdt":553,"Sh. Ln":1330,"Outs":2,"Weight":0.315},
  {"JC No":"23080603/07","Product Code":"ASGDP3BPRSC","Customer Name":"AL SALLAN FOOD","Product Description":"CBB BRIT GOODDAY PISTA 6X8X72G-325312","Sch.Qty":8000,"Ply":3,"Top":"Brown","Type":"RSC","L":312,"W":242,"H":197,"Sh Wdt":439,"Sh. Ln":1148,"Outs":3,"Weight":0.189},
  {"JC No":"23080607/01","Product Code":"MANFR13WRSC","Customer Name":"MANAR FOOD","Product Description":"FREJON CANDLE 12X900G 315X250X230MM","Sch.Qty":1200,"Ply":3,"Top":"White","Type":"RSC","L":315,"W":250,"H":230,"Sh Wdt":540,"Sh. Ln":1372,"Outs":3,"Weight":0.388},
  {"JC No":"23080608/01","Product Code":"MANKM13WRSC","Customer Name":"MANAR FOOD","Product Description":"KARMA MIXED HERBS 12X50G 315X195X215MM","Sch.Qty":1200,"Ply":3,"Top":"White","Type":"RSC","L":315,"W":195,"H":215,"Sh Wdt":437,"Sh. Ln":1372,"Outs":3,"Weight":0.305},
  {"JC No":"23080609/01","Product Code":"MANKA13WRSC","Customer Name":"MANAR FOOD","Product Description":"KARMA CARDAMOM 12X50G - 275X195X255MM","Sch.Qty":1200,"Ply":3,"Top":"White","Type":"RSC","L":275,"W":195,"H":255,"Sh Wdt":437,"Sh. Ln":1250,"Outs":3,"Weight":0.276},
  {"JC No":"23080610/01","Product Code":"MANKB13WRSC","Customer Name":"MANAR FOOD","Product Description":"KARMA BLACK PEPPER 50G 275X195X255MM","Sch.Qty":1200,"Ply":3,"Top":"White","Type":"RSC","L":275,"W":195,"H":255,"Sh Wdt":437,"Sh. Ln":1250,"Outs":3,"Weight":0.276},
  {"JC No":"23080611/01","Product Code":"MANKC13WRSC","Customer Name":"MANAR FOOD","Product Description":"KARMA CINNAMON 12X50G - 275X195X255MM","Sch.Qty":1200,"Ply":3,"Top":"White","Type":"RSC","L":275,"W":195,"H":255,"Sh Wdt":437,"Sh. Ln":1250,"Outs":3,"Weight":0.276},
  {"JC No":"23080613/01","Product Code":"MANKA13WAAA","Customer Name":"MANAR FOOD","Product Description":"KARMA SPICE MIX 12X50G 275X195X255MM","Sch.Qty":1200,"Ply":3,"Top":"White","Type":"RSC","L":275,"W":195,"H":255,"Sh Wdt":437,"Sh. Ln":1250,"Outs":3,"Weight":0.276},
  {"JC No":"23080619/01","Product Code":"OMRCP35BRSC","Customer Name":"OMAN REFRESHMEN","Product Description":"CAPRI-SUN WILD CHERRY 10X0.2L","Sch.Qty":200000,"Ply":5,"Top":"Brown","Type":"RSC","L":266,"W":213,"H":278,"Sh Wdt":445,"Sh. Ln":1090,"Outs":3,"Weight":0.086},
  {"JC No":"23080619/04","Product Code":"OMRCP35BRSC","Customer Name":"OMAN REFRESHMEN","Product Description":"CAPRI-SUN WILD CHERRY 10X0.2L","Sch.Qty":44000,"Ply":5,"Top":"Brown","Type":"RSC","L":266,"W":213,"H":278,"Sh Wdt":445,"Sh. Ln":1090,"Outs":3,"Weight":0.086},
  {"JC No":"23080620/01","Product Code":"OMRPA35BRSC","Customer Name":"OMAN REFRESHMEN","Product Description":"CAPRI-SUN PASSION 10X0.2L","Sch.Qty":15000,"Ply":5,"Top":"Brown","Type":"RSC","L":266,"W":213,"H":278,"Sh Wdt":445,"Sh. Ln":1090,"Outs":3,"Weight":0.086},
  {"JC No":"23080621/01","Product Code":"OMROR35BRSC","Customer Name":"OMAN REFRESHMEN","Product Description":"CAPRI-SUN ORANGE 10X0.2L","Sch.Qty":7000,"Ply":5,"Top":"Brown","Type":"RSC","L":266,"W":213,"H":278,"Sh Wdt":445,"Sh. Ln":1090,"Outs":3,"Weight":0.086},
  {"JC No":"23080622/01","Product Code":"OMRST35BRSC","Customer Name":"OMAN REFRESHMEN","Product Description":"CAPRI-SUN STRAWBERRY 10X0.2L","Sch.Qty":7000,"Ply":5,"Top":"Brown","Type":"RSC","L":266,"W":213,"H":278,"Sh Wdt":445,"Sh. Ln":1090,"Outs":3,"Weight":0.086},
  {"JC No":"23080623/01","Product Code":"OMRTR35BRSC","Customer Name":"OMAN REFRESHMEN","Product Description":"CAPRI-SUN TROPICAL 10X0.2L","Sch.Qty":7000,"Ply":5,"Top":"Brown","Type":"RSC","L":266,"W":213,"H":278,"Sh Wdt":445,"Sh. Ln":1090,"Outs":3,"Weight":0.086},
  {"JC No":"23080624/01","Product Code":"OMRSP35BRSC","Customer Name":"OMAN REFRESHMEN","Product Description":"CAPRI-SUN SPEARMINT 10X0.2L","Sch.Qty":7000,"Ply":5,"Top":"Brown","Type":"RSC","L":266,"W":213,"H":278,"Sh Wdt":445,"Sh. Ln":1090,"Outs":3,"Weight":0.086},
  {"JC No":"23080625/01","Product Code":"OMRMA35BRSC","Customer Name":"OMAN REFRESHMEN","Product Description":"CAPRI-SUN MANGO 10X0.2L","Sch.Qty":6600,"Ply":5,"Top":"Brown","Type":"RSC","L":266,"W":213,"H":278,"Sh Wdt":445,"Sh. Ln":1090,"Outs":3,"Weight":0.086},
  {"JC No":"23080628/01","Product Code":"AMQWH55BRSC","Customer Name":"AMQ TRAD. LLC.","Product Description":"WHIRLPOOL WASHING MACHINE 10KG CARTON","Sch.Qty":25000,"Ply":5,"Top":"Brown","Type":"RSC","L":600,"W":630,"H":990,"Sh Wdt":1500,"Sh. Ln":3600,"Outs":1,"Weight":0.257},
  {"JC No":"23080630/01","Product Code":"ALSIA25WDCN","Customer Name":"AL SALLAN FOOD","Product Description":"ISLAND PINEAPPLE SLICES 6X3KG","Sch.Qty":1500,"Ply":5,"Top":"White","Type":"DC","L":295,"W":240,"H":330,"Sh Wdt":1012,"Sh. Ln":1138,"Outs":1,"Weight":0.469},
  {"JC No":"23080631/01","Product Code":"ALSMF25WDCN","Customer Name":"AL SALLAN FOOD","Product Description":"ISLAND MIXED FRUIT COCKTAIL 6X3KG","Sch.Qty":1000,"Ply":5,"Top":"White","Type":"DC","L":295,"W":240,"H":330,"Sh Wdt":1012,"Sh. Ln":1138,"Outs":1,"Weight":0.469},
  {"JC No":"23080632/01","Product Code":"ALSTM25WDCN","Customer Name":"AL SALLAN FOOD","Product Description":"ISLAND TOMATO PULP 6X3KG","Sch.Qty":1000,"Ply":5,"Top":"White","Type":"DC","L":295,"W":240,"H":330,"Sh Wdt":1012,"Sh. Ln":1138,"Outs":1,"Weight":0.469},
  {"JC No":"23080635/01","Product Code":"ALFJF25WRSC","Customer Name":"AL JUFAIR FOOD","Product Description":"JUFAIR FRESH DATES 240X305X355MM","Sch.Qty":6000,"Ply":5,"Top":"White","Type":"RSC","L":240,"W":305,"H":355,"Sh Wdt":1000,"Sh. Ln":1188,"Outs":1,"Weight":0.461},
  {"JC No":"23080635/02","Product Code":"ALFJF25WRSC","Customer Name":"AL JUFAIR FOOD","Product Description":"JUFAIR FRESH DATES 240X305X355MM","Sch.Qty":3000,"Ply":5,"Top":"White","Type":"RSC","L":240,"W":305,"H":355,"Sh Wdt":1000,"Sh. Ln":1188,"Outs":1,"Weight":0.461},
  {"JC No":"23080637/01","Product Code":"ALSSF13WRSC","Customer Name":"AL SALLAN FOOD","Product Description":"SPICY FISH SAUCE 24X180ML-326027","Sch.Qty":1000,"Ply":3,"Top":"White","Type":"RSC","L":300,"W":245,"H":193,"Sh Wdt":460,"Sh. Ln":1218,"Outs":3,"Weight":0.241},
  {"JC No":"23080638/01","Product Code":"ALSSY13WRSC","Customer Name":"AL SALLAN FOOD","Product Description":"SOY SAUCE 24X180ML - 325938","Sch.Qty":1000,"Ply":3,"Top":"White","Type":"RSC","L":300,"W":245,"H":193,"Sh Wdt":460,"Sh. Ln":1218,"Outs":3,"Weight":0.241},
  {"JC No":"23080640/02","Product Code":"ALIOS25WDCN","Customer Name":"AL SALLAN FOOD","Product Description":"ISLAND ORANGE SLICES 6X3KG","Sch.Qty":1500,"Ply":5,"Top":"White","Type":"DC","L":295,"W":240,"H":330,"Sh Wdt":1012,"Sh. Ln":1138,"Outs":1,"Weight":0.469},
  {"JC No":"23080641/01","Product Code":"BARMN13WRSC","Customer Name":"barkati","Product Description":"MUKHALLAT NUSAIBAH 400ML-6PCS","Sch.Qty":3000,"Ply":3,"Top":"White","Type":"RSC","L":200,"W":200,"H":255,"Sh Wdt":380,"Sh. Ln":1062,"Outs":3,"Weight":0.139},
  {"JC No":"23080643/01","Product Code":"BARMT13WRSC","Customer Name":"barkati","Product Description":"MUKHALLAT TALYOON 400ML-6PCS","Sch.Qty":3000,"Ply":3,"Top":"White","Type":"RSC","L":200,"W":200,"H":255,"Sh Wdt":380,"Sh. Ln":1062,"Outs":3,"Weight":0.139},
  {"JC No":"23080645/01","Product Code":"ALIMF35WRSC","Customer Name":"ALI SHAIHANI FO","Product Description":"MAGIC FRESH PINEAPPLE 12X450G","Sch.Qty":5000,"Ply":5,"Top":"White","Type":"RSC","L":265,"W":240,"H":276,"Sh Wdt":468,"Sh. Ln":1250,"Outs":3,"Weight":0.337},
  {"JC No":"23080645/02","Product Code":"ALIMF35WRSC","Customer Name":"ALI SHAIHANI FO","Product Description":"MAGIC FRESH PINEAPPLE 12X450G","Sch.Qty":3000,"Ply":5,"Top":"White","Type":"RSC","L":265,"W":240,"H":276,"Sh Wdt":468,"Sh. Ln":1250,"Outs":3,"Weight":0.337},
  {"JC No":"23080647/01","Product Code":"ALIMM35WRSC","Customer Name":"ALI SHAIHANI FO","Product Description":"MAGIC FRESH MIXED FRUIT 24X450G","Sch.Qty":1500,"Ply":5,"Top":"White","Type":"RSC","L":330,"W":285,"H":199,"Sh Wdt":600,"Sh. Ln":1296,"Outs":2,"Weight":0.689},
  {"JC No":"23080648/01","Product Code":"KHIJB25WRSC","Customer Name":"KHAIRAT","Product Description":"JANNATI BADAM 1KG X 12 - 360X285X305MM","Sch.Qty":2000,"Ply":5,"Top":"White","Type":"RSC","L":360,"W":285,"H":305,"Sh Wdt":618,"Sh. Ln":1498,"Outs":2,"Weight":0.703},
  {"JC No":"23080649/01","Product Code":"KHIJP25WRSC","Customer Name":"KHAIRAT","Product Description":"JANNATI PISTA 1KG X 12 - 360X285X305MM","Sch.Qty":2000,"Ply":5,"Top":"White","Type":"RSC","L":360,"W":285,"H":305,"Sh Wdt":618,"Sh. Ln":1498,"Outs":2,"Weight":0.703},
  {"JC No":"23080650/01","Product Code":"KHIJC25WRSC","Customer Name":"KHAIRAT","Product Description":"JANNATI CASHEW 1KG X 12 - 360X285X305MM","Sch.Qty":2000,"Ply":5,"Top":"White","Type":"RSC","L":360,"W":285,"H":305,"Sh Wdt":618,"Sh. Ln":1498,"Outs":2,"Weight":0.703},
  {"JC No":"23080652/01","Product Code":"KHIJW25WRSC","Customer Name":"KHAIRAT","Product Description":"JANNATI WALNUT 1KG X 12 - 360X285X305MM","Sch.Qty":2000,"Ply":5,"Top":"White","Type":"RSC","L":360,"W":285,"H":305,"Sh Wdt":618,"Sh. Ln":1498,"Outs":2,"Weight":0.703},
  {"JC No":"23080658/01","Product Code":"ALMMG35BRSC","Customer Name":"AL MUDAN","Product Description":"MEGA MANGO 42X200ML","Sch.Qty":3000,"Ply":5,"Top":"Brown","Type":"RSC","L":338,"W":260,"H":350,"Sh Wdt":558,"Sh. Ln":1418,"Outs":2,"Weight":0.45},
  {"JC No":"23080659/01","Product Code":"ALMGU35BRSC","Customer Name":"AL MUDAN","Product Description":"GUAVA 42X200ML","Sch.Qty":3000,"Ply":5,"Top":"Brown","Type":"RSC","L":338,"W":260,"H":350,"Sh Wdt":558,"Sh. Ln":1418,"Outs":2,"Weight":0.45},
  {"JC No":"23080660/01","Product Code":"ALMLC35BRSC","Customer Name":"AL MUDAN","Product Description":"LEMON COCKTAIL 42X200ML","Sch.Qty":3000,"Ply":5,"Top":"Brown","Type":"RSC","L":338,"W":260,"H":350,"Sh Wdt":558,"Sh. Ln":1418,"Outs":2,"Weight":0.45},
  {"JC No":"23080675/01","Product Code":"SAFMK35WRSC","Customer Name":"SAFA AL BAHER","Product Description":"MARKEB 10KG X 2 BAGS- 367X290X380MM","Sch.Qty":2000,"Ply":5,"Top":"White","Type":"RSC","L":367,"W":290,"H":380,"Sh Wdt":620,"Sh. Ln":1514,"Outs":2,"Weight":0.476},
  {"JC No":"23080680/01","Product Code":"NEHCO13WRSC","Customer Name":"NEHAD AGRONOMY","Product Description":"COCOPEAT 40X40X13CM CARTON BOX","Sch.Qty":2000,"Ply":3,"Top":"White","Type":"RSC","L":420,"W":420,"H":150,"Sh Wdt":430,"Sh. Ln":1630,"Outs":2,"Weight":0.498},
  {"JC No":"23080684/01","Product Code":"KHJNM25WRSC","Customer Name":"KHAIRAT","Product Description":"JANNATI MIXED NUTS 1KG X 12 - 360X285X305MM","Sch.Qty":2000,"Ply":5,"Top":"White","Type":"RSC","L":360,"W":285,"H":305,"Sh Wdt":618,"Sh. Ln":1498,"Outs":2,"Weight":0.703},
  {"JC No":"23080686/01","Product Code":"OMFMZ35WRSC","Customer Name":"OMAN FOODSTUFF","Product Description":"MAZOLA 6X5L - 419X390X340MM","Sch.Qty":4500,"Ply":5,"Top":"White","Type":"RSC","L":419,"W":390,"H":340,"Sh Wdt":792,"Sh. Ln":1398,"Outs":1,"Weight":0.759},
  {"JC No":"23080688/04","Product Code":"ASFKN3BRSC","Customer Name":"AL SALLAN FOOD","Product Description":"APPY FIZZ 350ML X24 - 325357","Sch.Qty":2000,"Ply":3,"Top":"Brown","Type":"RSC","L":322,"W":265,"H":268,"Sh Wdt":520,"Sh. Ln":1292,"Outs":3,"Weight":0.285},
  {"JC No":"23080689/01","Product Code":"ASFKN3BRSC","Customer Name":"AL SALLAN FOOD","Product Description":"APPY FIZZ APPLE 350ML X24 - 325396","Sch.Qty":2000,"Ply":3,"Top":"Brown","Type":"RSC","L":322,"W":265,"H":268,"Sh Wdt":520,"Sh. Ln":1292,"Outs":3,"Weight":0.285},
  {"JC No":"23080693/01","Product Code":"KHIJF25WRSC","Customer Name":"KHAIRAT","Product Description":"JANNATI FIG 1KG X 12 - 360X285X305MM","Sch.Qty":2000,"Ply":5,"Top":"White","Type":"RSC","L":360,"W":285,"H":305,"Sh Wdt":618,"Sh. Ln":1498,"Outs":2,"Weight":0.703},
];

// Derive computed fields
const DATA = RAW_DATA.map(r => ({
  ...r,
  sheet_area_m2: parseFloat(((r["Sh Wdt"] * r["Sh. Ln"]) / 1_000_000).toFixed(4)),
  total_sheets: r["Outs"] > 0 ? Math.ceil(r["Sch.Qty"] / r["Outs"]) : r["Sch.Qty"],
  total_board_m2: parseFloat(((r["Sh Wdt"] * r["Sh. Ln"] / 1_000_000) * (r["Outs"] > 0 ? r["Sch.Qty"] / r["Outs"] : r["Sch.Qty"])).toFixed(2)),
  total_weight_kg: parseFloat((r["Weight"] * r["Sch.Qty"]).toFixed(2)),
}));

const ACCENT = "#E8501A";
const ACCENT2 = "#2D6A4F";
const PALETTE = ["#E8501A","#2D6A4F","#F4A261","#264653","#E9C46A","#A8DADC","#457B9D","#1D3557","#6D6875","#B5838D"];

// ─── HELPERS ───────────────────────────────────────────────────────────────
function fmt(n, decimals = 0) {
  if (n == null || isNaN(n)) return "—";
  return n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function StatCard({ label, value, sub, color = ACCENT }) {
  return (
    <div style={{ background: "#1a1a1a", borderRadius: 12, padding: "18px 22px", borderTop: `3px solid ${color}` }}>
      <div style={{ fontSize: 11, color: "#888", letterSpacing: 1, textTransform: "uppercase", marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: 700, color: "#fff", fontFamily: "'DM Serif Display', serif" }}>{value}</div>
      {sub && <div style={{ fontSize: 12, color: "#666", marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

// ─── CUSTOMER SUMMARY ──────────────────────────────────────────────────────
function CustomerTab() {
  const [sortBy, setSortBy] = useState("Total_Qty");

  const custData = useMemo(() => {
    const map = {};
    DATA.forEach(r => {
      const c = r["Customer Name"] || "Unknown";
      if (!map[c]) map[c] = { name: c, orders: 0, qty: 0, weight: 0, board: 0 };
      map[c].orders += 1;
      map[c].qty += r["Sch.Qty"];
      map[c].weight += r.total_weight_kg;
      map[c].board += r.total_board_m2;
    });
    return Object.values(map).sort((a, b) => b[sortBy === "Total_Qty" ? "qty" : sortBy === "weight" ? "weight" : "orders"] - a[sortBy === "Total_Qty" ? "qty" : sortBy === "weight" ? "weight" : "orders"]);
  }, [sortBy]);

  const top8 = custData.slice(0, 8);

  const pieData = custData.slice(0, 6).map(c => ({ name: c.name, value: c.qty }));
  const totalQty = custData.reduce((s, c) => s + c.qty, 0);
  const totalWeight = custData.reduce((s, c) => s + c.weight, 0);
  const totalBoard = custData.reduce((s, c) => s + c.board, 0);

  return (
    <div>
      {/* KPI Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 24 }}>
        <StatCard label="Total Boxes Ordered" value={fmt(totalQty)} sub={`Across ${custData.length} customers`} color={ACCENT} />
        <StatCard label="Total Material Weight" value={`${fmt(totalWeight)} kg`} sub="Estimated board weight" color={ACCENT2} />
        <StatCard label="Total Board Area" value={`${fmt(totalBoard)} m²`} sub="Corrugated sheet area" color="#F4A261" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 20, marginBottom: 24 }}>
        {/* Bar Chart */}
        <div style={{ background: "#1a1a1a", borderRadius: 12, padding: "20px 16px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <span style={{ color: "#ccc", fontWeight: 600, fontSize: 13 }}>Volume by Customer</span>
            <div style={{ display: "flex", gap: 6 }}>
              {["Total_Qty","weight","orders"].map(k => (
                <button key={k} onClick={() => setSortBy(k)}
                  style={{ fontSize: 10, padding: "3px 10px", borderRadius: 20, border: "none", cursor: "pointer",
                    background: sortBy === k ? ACCENT : "#2a2a2a", color: sortBy === k ? "#fff" : "#888" }}>
                  {k === "Total_Qty" ? "Qty" : k === "weight" ? "Weight" : "Orders"}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={top8} layout="vertical" margin={{ left: 0, right: 20 }}>
              <XAxis type="number" tick={{ fill: "#666", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fill: "#aaa", fontSize: 10 }} width={110} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "#222", border: "none", borderRadius: 8, fontSize: 12 }} labelStyle={{ color: "#fff" }} />
              <Bar dataKey={sortBy === "Total_Qty" ? "qty" : sortBy === "weight" ? "weight" : "orders"} radius={[0, 4, 4, 0]}>
                {top8.map((_, i) => <Cell key={i} fill={i === 0 ? ACCENT : i === 1 ? "#E8501A99" : "#333"} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div style={{ background: "#1a1a1a", borderRadius: 12, padding: "20px 16px" }}>
          <div style={{ color: "#ccc", fontWeight: 600, fontSize: 13, marginBottom: 16 }}>Order Share (Top 6)</div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" outerRadius={75} dataKey="value" stroke="none">
                {pieData.map((_, i) => <Cell key={i} fill={PALETTE[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "#222", border: "none", borderRadius: 8, fontSize: 11 }} formatter={(v) => fmt(v)} />
              <Legend iconSize={8} wrapperStyle={{ fontSize: 10, color: "#999" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Table */}
      <div style={{ background: "#1a1a1a", borderRadius: 12, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
          <thead>
            <tr style={{ background: "#111" }}>
              {["Customer","Orders","Total Qty","Total Weight (kg)","Board Area (m²)","Avg Box Wt (kg)"].map(h => (
                <th key={h} style={{ padding: "12px 16px", textAlign: h === "Customer" ? "left" : "right", color: "#666", fontWeight: 600, letterSpacing: 0.5, fontSize: 10, textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {custData.map((c, i) => (
              <tr key={i} style={{ borderTop: "1px solid #222" }}>
                <td style={{ padding: "11px 16px", color: "#ddd", fontWeight: 500 }}>{c.name}</td>
                <td style={{ padding: "11px 16px", color: "#888", textAlign: "right" }}>{c.orders}</td>
                <td style={{ padding: "11px 16px", color: i === 0 ? ACCENT : "#ccc", textAlign: "right", fontWeight: i === 0 ? 700 : 400 }}>{fmt(c.qty)}</td>
                <td style={{ padding: "11px 16px", color: "#ccc", textAlign: "right" }}>{fmt(c.weight, 1)}</td>
                <td style={{ padding: "11px 16px", color: "#ccc", textAlign: "right" }}>{fmt(c.board, 1)}</td>
                <td style={{ padding: "11px 16px", color: "#888", textAlign: "right" }}>{fmt(c.qty > 0 ? c.weight / c.qty : 0, 3)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── MATERIAL ESTIMATOR ────────────────────────────────────────────────────
function EstimatorTab() {
  const [length, setLength] = useState(312);
  const [width, setWidth] = useState(242);
  const [height, setHeight] = useState(197);
  const [ply, setPly] = useState(3);
  const [type, setType] = useState("RSC");
  const [qty, setQty] = useState(8000);
  const [outs, setOuts] = useState(3);
  const [trimWaste, setTrimWaste] = useState(2.5);

  const results = useMemo(() => {
    if (!length || !width || !qty || !outs) return null;

    // Sheet size calculation based on box type
    let sheetWidth, sheetLength;
    if (type === "RSC") {
      // RSC: Width = (L + W) × 2 + trim; Length = W + H + flap (≈ W/2) + trim
      const rawW = (length + width) * 2;
      const rawL = width + height + (height / 2);
      sheetWidth = Math.ceil(rawW * (1 + trimWaste / 100) / outs);
      sheetLength = Math.ceil(rawL * (1 + trimWaste / 100));
    } else {
      // DC: based on blank size
      sheetWidth = Math.ceil((length + 2 * height) * (1 + trimWaste / 100) / outs);
      sheetLength = Math.ceil((width + 2 * height) * (1 + trimWaste / 100));
    }

    const sheetArea = (sheetWidth * sheetLength) / 1_000_000;
    const totalSheets = Math.ceil(qty / outs);
    const totalBoard = sheetArea * totalSheets;
    const weightPerBox = sheetArea * ply * 0.028; // rough: 28g per m² per ply layer
    const totalWeight = weightPerBox * qty;

    // Find similar orders in the data
    const similar = DATA.filter(r =>
      r["Type"] === type &&
      r["Ply"] === ply &&
      Math.abs(r["L"] - length) < 60 &&
      Math.abs(r["W"] - width) < 60
    ).slice(0, 3);

    return { sheetWidth, sheetLength, sheetArea, totalSheets, totalBoard, weightPerBox, totalWeight, similar };
  }, [length, width, height, ply, type, qty, outs, trimWaste]);

  const inputStyle = {
    background: "#111", border: "1px solid #2a2a2a", borderRadius: 8, padding: "10px 14px",
    color: "#fff", fontSize: 14, width: "100%", outline: "none", boxSizing: "border-box"
  };
  const labelStyle = { fontSize: 11, color: "#666", marginBottom: 6, display: "block", letterSpacing: 0.5, textTransform: "uppercase" };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
      {/* Inputs */}
      <div style={{ background: "#1a1a1a", borderRadius: 12, padding: 24 }}>
        <div style={{ color: "#ccc", fontWeight: 600, fontSize: 13, marginBottom: 20, letterSpacing: 0.5 }}>BOX SPECIFICATIONS</div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 14 }}>
          {[["Length (mm)", length, setLength], ["Width (mm)", width, setWidth], ["Height (mm)", height, setHeight]].map(([lbl, val, fn]) => (
            <div key={lbl}>
              <label style={labelStyle}>{lbl}</label>
              <input style={inputStyle} type="number" value={val} onChange={e => fn(+e.target.value)} />
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
          <div>
            <label style={labelStyle}>Box Type</label>
            <select style={inputStyle} value={type} onChange={e => setType(e.target.value)}>
              <option value="RSC">RSC (Regular Slotted)</option>
              <option value="DC">DC (Die Cut)</option>
            </select>
          </div>
          <div>
            <label style={labelStyle}>Ply Count</label>
            <select style={inputStyle} value={ply} onChange={e => setPly(+e.target.value)}>
              <option value={2}>2-Ply</option>
              <option value={3}>3-Ply</option>
              <option value={5}>5-Ply</option>
            </select>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
          {[["Qty (boxes)", qty, setQty], ["Outs / Sheet", outs, setOuts], ["Trim Waste %", trimWaste, setTrimWaste]].map(([lbl, val, fn]) => (
            <div key={lbl}>
              <label style={labelStyle}>{lbl}</label>
              <input style={inputStyle} type="number" value={val} onChange={e => fn(+e.target.value)} />
            </div>
          ))}
        </div>

        {results?.similar.length > 0 && (
          <div style={{ marginTop: 20 }}>
            <div style={{ fontSize: 11, color: "#555", marginBottom: 10, textTransform: "uppercase", letterSpacing: 0.5 }}>Similar past orders</div>
            {results.similar.map((r, i) => (
              <div key={i} style={{ background: "#111", borderRadius: 8, padding: "10px 14px", marginBottom: 8, fontSize: 11 }}>
                <div style={{ color: "#888", marginBottom: 2 }}>{r["Customer Name"]} — {r["Product Description"].slice(0, 45)}...</div>
                <div style={{ color: "#555" }}>
                  {r["L"]}×{r["W"]}×{r["H"]}mm · {r["Ply"]}-ply {r["Type"]} · {fmt(r["Sch.Qty"])} boxes · {r["Weight"]} kg/box
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Results */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {results ? (
          <>
            <div style={{ background: "#1a1a1a", borderRadius: 12, padding: 24 }}>
              <div style={{ color: "#ccc", fontWeight: 600, fontSize: 13, marginBottom: 20, letterSpacing: 0.5 }}>SHEET DIMENSIONS</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                <div style={{ textAlign: "center", background: "#111", borderRadius: 10, padding: 16 }}>
                  <div style={{ fontSize: 11, color: "#666", marginBottom: 6 }}>SHEET WIDTH</div>
                  <div style={{ fontSize: 26, fontWeight: 700, color: ACCENT, fontFamily: "monospace" }}>{fmt(results.sheetWidth)}</div>
                  <div style={{ fontSize: 10, color: "#555" }}>mm</div>
                </div>
                <div style={{ textAlign: "center", background: "#111", borderRadius: 10, padding: 16 }}>
                  <div style={{ fontSize: 11, color: "#666", marginBottom: 6 }}>SHEET LENGTH</div>
                  <div style={{ fontSize: 26, fontWeight: 700, color: ACCENT, fontFamily: "monospace" }}>{fmt(results.sheetLength)}</div>
                  <div style={{ fontSize: 10, color: "#555" }}>mm</div>
                </div>
              </div>
              <div style={{ textAlign: "center", background: "#111", borderRadius: 10, padding: 12, marginTop: 12 }}>
                <div style={{ fontSize: 11, color: "#666", marginBottom: 4 }}>SHEET AREA</div>
                <div style={{ fontSize: 20, fontWeight: 700, color: "#e0e0e0" }}>{results.sheetArea.toFixed(4)} m²</div>
              </div>
            </div>

            <div style={{ background: "#1a1a1a", borderRadius: 12, padding: 24 }}>
              <div style={{ color: "#ccc", fontWeight: 600, fontSize: 13, marginBottom: 16, letterSpacing: 0.5 }}>PRODUCTION TOTALS</div>
              {[
                ["Total Sheets to Cut", fmt(results.totalSheets), ACCENT2],
                ["Total Board Area", `${fmt(results.totalBoard, 1)} m²`, "#F4A261"],
                ["Est. Weight per Box", `${results.weightPerBox.toFixed(3)} kg`, "#A8DADC"],
                ["Est. Total Weight", `${fmt(results.totalWeight, 1)} kg`, ACCENT],
              ].map(([label, val, color]) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid #222" }}>
                  <span style={{ color: "#777", fontSize: 12 }}>{label}</span>
                  <span style={{ color, fontWeight: 700, fontSize: 15, fontFamily: "monospace" }}>{val}</span>
                </div>
              ))}
            </div>

            {/* Visual box diagram */}
            <div style={{ background: "#1a1a1a", borderRadius: 12, padding: 20 }}>
              <div style={{ color: "#555", fontSize: 11, marginBottom: 12, textTransform: "uppercase", letterSpacing: 0.5 }}>Box Proportion</div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
                {[["L", length, ACCENT], ["W", width, ACCENT2], ["H", height, "#F4A261"]].map(([dim, val, col]) => {
                  const maxV = Math.max(length, width, height);
                  const h = Math.round((val / maxV) * 80);
                  return (
                    <div key={dim} style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
                      <div style={{ height: h, background: col, width: "100%", borderRadius: "4px 4px 0 0", opacity: 0.85 }} />
                      <div style={{ fontSize: 10, color: "#666", marginTop: 5 }}>{dim}: {val}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        ) : (
          <div style={{ background: "#1a1a1a", borderRadius: 12, padding: 40, textAlign: "center", color: "#555" }}>
            Fill in the box specs to see calculations
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MAIN APP ──────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("estimator");

  return (
    <div style={{ minHeight: "100vh", background: "#0d0d0d", color: "#fff", fontFamily: "'DM Sans', sans-serif", padding: "28px 32px" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&display=swap" rel="stylesheet" />

      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
          <div style={{ width: 6, height: 32, background: ACCENT, borderRadius: 3 }} />
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, fontFamily: "'DM Serif Display', serif", letterSpacing: -0.5 }}>
              Production Analytics
            </div>
            <div style={{ fontSize: 12, color: "#555", marginTop: 2 }}>Corrugated Carton Manufacturing · Job Card Master</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 24, background: "#1a1a1a", borderRadius: 10, padding: 4, width: "fit-content" }}>
        {[["estimator", "📐 Material Estimator"], ["customers", "👥 Customer Analytics"]].map(([key, label]) => (
          <button key={key} onClick={() => setTab(key)}
            style={{ padding: "9px 20px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, fontFamily: "inherit",
              background: tab === key ? ACCENT : "transparent", color: tab === key ? "#fff" : "#666", transition: "all 0.15s" }}>
            {label}
          </button>
        ))}
      </div>

      {tab === "estimator" ? <EstimatorTab /> : <CustomerTab />}
    </div>
  );
}
