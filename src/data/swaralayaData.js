export const SWARALAYA_DATA = {
  "overview": {
    "total_songs": 18952,
    "total_columns": 24,
    "total_artists": 6350,
    "unique_track_ids": 18952,
    "unique_track_names": 13695,
    "duplicate_rows": 0,
    "duplicate_track_ids": 0,
    "duplicate_song_artist": 4409,
    "total_missing_cells": 60,
    "missing_by_column": {
      "acousticness": 6,
      "danceability": 6,
      "energy": 6,
      "instrumentalness": 6,
      "liveness": 6,
      "loudness": 6,
      "speechiness": 6,
      "tempo": 6,
      "valence": 6,
      "mood_category": 6
    },
    "rows_with_any_missing": 6,
    "year_min": 1976,
    "year_max": 2024
  },
  "languages": [
    {
      "language": "Tamil",
      "count": 12609,
      "percentage": 66.53,
      "avg_popularity": 11.91,
      "median_popularity": 3.0,
      "max_popularity": 80,
      "avg_energy": 0.62,
      "avg_danceability": 0.658,
      "avg_valence": 0.618,
      "avg_acousticness": 0.429,
      "avg_tempo": 119.0,
      "top_song": "Chuttamalle (From \"Devara Part 1\")",
      "top_artist": "Shilpa Rao, Anirudh Ravichander, Ramajogayya Sastry"
    },
    {
      "language": "Hindi",
      "count": 5740,
      "percentage": 30.29,
      "avg_popularity": 18.2,
      "median_popularity": 11.0,
      "max_popularity": 83,
      "avg_energy": 0.654,
      "avg_danceability": 0.604,
      "avg_valence": 0.518,
      "avg_acousticness": 0.4,
      "avg_tempo": 115.7,
      "top_song": "Satranga (From \"ANIMAL\")",
      "top_artist": "Arijit Singh, Shreyas Puranik, Siddharth - Garima"
    },
    {
      "language": "Telugu",
      "count": 321,
      "percentage": 1.69,
      "avg_popularity": 14.32,
      "median_popularity": 9.0,
      "max_popularity": 66,
      "avg_energy": 0.67,
      "avg_danceability": 0.638,
      "avg_valence": 0.526,
      "avg_acousticness": 0.394,
      "avg_tempo": 120.3,
      "top_song": "Fear Song (From \"Devara Part 1\") [Telugu]",
      "top_artist": "Anirudh Ravichander, Ramajogayya Sastry"
    },
    {
      "language": "Malayalam",
      "count": 282,
      "percentage": 1.49,
      "avg_popularity": 7.32,
      "median_popularity": 2.0,
      "max_popularity": 53,
      "avg_energy": 0.675,
      "avg_danceability": 0.636,
      "avg_valence": 0.529,
      "avg_acousticness": 0.419,
      "avg_tempo": 116.8,
      "top_song": "Neenaade Naa",
      "top_artist": "Thaman S, Armaan Malik, Shreya Ghoshal"
    }
  ],
  "mood_categories": [
    {
      "category": "Happy & Calm",
      "count": 2505,
      "percentage": 13.22,
      "avg_valence": 0.706,
      "avg_energy": 0.394,
      "avg_danceability": 0.671,
      "avg_acousticness": 0.669,
      "avg_tempo": 118.0,
      "avg_popularity": 10.51,
      "sample_track": "Satranga (From \"ANIMAL\")",
      "sample_artist": "Arijit Singh, Shreyas Puranik, Siddharth - Garima"
    },
    {
      "category": "Happy & Energetic",
      "count": 9751,
      "percentage": 51.45,
      "avg_valence": 0.733,
      "avg_energy": 0.741,
      "avg_danceability": 0.692,
      "avg_acousticness": 0.336,
      "avg_tempo": 119.2,
      "avg_popularity": 13.14,
      "sample_track": "Chuttamalle (From \"Devara Part 1\")",
      "sample_artist": "Shilpa Rao, Anirudh Ravichander, Ramajogayya Sastry"
    },
    {
      "category": "Sad & Calm",
      "count": 2647,
      "percentage": 13.97,
      "avg_valence": 0.284,
      "avg_energy": 0.363,
      "avg_danceability": 0.513,
      "avg_acousticness": 0.626,
      "avg_tempo": 114.0,
      "avg_popularity": 14.15,
      "sample_track": "Husn",
      "sample_artist": "Anuv Jain"
    },
    {
      "category": "Sad & Energetic",
      "count": 4043,
      "percentage": 21.33,
      "avg_valence": 0.351,
      "avg_energy": 0.693,
      "avg_danceability": 0.584,
      "avg_acousticness": 0.33,
      "avg_tempo": 117.8,
      "avg_popularity": 17.16,
      "sample_track": "O Maahi (From \"Dunki\")",
      "sample_artist": "Pritam, Arijit Singh, Irshad Kamil"
    }
  ],
  "core_moods": [
    {
      "mood": "Happy",
      "count": 8338,
      "percentage": 44.0
    },
    {
      "mood": "Neutral",
      "count": 6202,
      "percentage": 32.72
    },
    {
      "mood": "Sad",
      "count": 4412,
      "percentage": 23.28
    }
  ],
  "feature_stats": {
    "energy": {
      "mean": 0.632,
      "median": 0.645,
      "min": 0.003,
      "max": 0.999,
      "std": 0.197,
      "by_language": {
        "Hindi": 0.654,
        "Malayalam": 0.675,
        "Tamil": 0.62,
        "Telugu": 0.67
      },
      "histogram": [
        {
          "label": "0.00",
          "count": 47
        },
        {
          "label": "0.10",
          "count": 200
        },
        {
          "label": "0.20",
          "count": 795
        },
        {
          "label": "0.30",
          "count": 1640
        },
        {
          "label": "0.40",
          "count": 2526
        },
        {
          "label": "0.50",
          "count": 2965
        },
        {
          "label": "0.60",
          "count": 3204
        },
        {
          "label": "0.70",
          "count": 3031
        },
        {
          "label": "0.80",
          "count": 2825
        },
        {
          "label": "0.90",
          "count": 1713
        }
      ]
    },
    "danceability": {
      "mean": 0.641,
      "median": 0.655,
      "min": 0.0,
      "max": 0.972,
      "std": 0.148,
      "by_language": {
        "Hindi": 0.604,
        "Malayalam": 0.636,
        "Tamil": 0.658,
        "Telugu": 0.638
      },
      "histogram": [
        {
          "label": "0.00",
          "count": 13
        },
        {
          "label": "0.10",
          "count": 59
        },
        {
          "label": "0.19",
          "count": 232
        },
        {
          "label": "0.29",
          "count": 802
        },
        {
          "label": "0.39",
          "count": 1818
        },
        {
          "label": "0.49",
          "count": 3413
        },
        {
          "label": "0.58",
          "count": 4321
        },
        {
          "label": "0.68",
          "count": 4613
        },
        {
          "label": "0.78",
          "count": 3063
        },
        {
          "label": "0.87",
          "count": 612
        }
      ]
    },
    "valence": {
      "mean": 0.585,
      "median": 0.606,
      "min": 0.0,
      "max": 0.985,
      "std": 0.231,
      "by_language": {
        "Hindi": 0.518,
        "Malayalam": 0.529,
        "Tamil": 0.618,
        "Telugu": 0.526
      },
      "histogram": [
        {
          "label": "0.00",
          "count": 348
        },
        {
          "label": "0.10",
          "count": 770
        },
        {
          "label": "0.20",
          "count": 1408
        },
        {
          "label": "0.30",
          "count": 1765
        },
        {
          "label": "0.39",
          "count": 2247
        },
        {
          "label": "0.49",
          "count": 2541
        },
        {
          "label": "0.59",
          "count": 2723
        },
        {
          "label": "0.69",
          "count": 2775
        },
        {
          "label": "0.79",
          "count": 2588
        },
        {
          "label": "0.89",
          "count": 1781
        }
      ]
    },
    "acousticness": {
      "mean": 0.419,
      "median": 0.392,
      "min": 0.0,
      "max": 0.995,
      "std": 0.296,
      "by_language": {
        "Hindi": 0.4,
        "Malayalam": 0.419,
        "Tamil": 0.429,
        "Telugu": 0.394
      },
      "histogram": [
        {
          "label": "0.00",
          "count": 3687
        },
        {
          "label": "0.10",
          "count": 2269
        },
        {
          "label": "0.20",
          "count": 1967
        },
        {
          "label": "0.30",
          "count": 1661
        },
        {
          "label": "0.40",
          "count": 1721
        },
        {
          "label": "0.50",
          "count": 1599
        },
        {
          "label": "0.60",
          "count": 1580
        },
        {
          "label": "0.70",
          "count": 1789
        },
        {
          "label": "0.80",
          "count": 1480
        },
        {
          "label": "0.90",
          "count": 1193
        }
      ]
    },
    "speechiness": {
      "mean": 0.09,
      "median": 0.053,
      "min": 0.0,
      "max": 0.944,
      "std": 0.089,
      "by_language": {
        "Hindi": 0.07,
        "Malayalam": 0.111,
        "Tamil": 0.099,
        "Telugu": 0.094
      },
      "histogram": [
        {
          "label": "0.00",
          "count": 13712
        },
        {
          "label": "0.09",
          "count": 2958
        },
        {
          "label": "0.19",
          "count": 1372
        },
        {
          "label": "0.28",
          "count": 565
        },
        {
          "label": "0.38",
          "count": 227
        },
        {
          "label": "0.47",
          "count": 70
        },
        {
          "label": "0.57",
          "count": 17
        },
        {
          "label": "0.66",
          "count": 6
        },
        {
          "label": "0.76",
          "count": 6
        },
        {
          "label": "0.85",
          "count": 13
        }
      ]
    },
    "instrumentalness": {
      "mean": 0.069,
      "median": 0.0,
      "min": 0.0,
      "max": 0.993,
      "std": 0.206,
      "by_language": {
        "Hindi": 0.022,
        "Malayalam": 0.04,
        "Tamil": 0.091,
        "Telugu": 0.077
      },
      "histogram": [
        {
          "label": "0.00",
          "count": 16723
        },
        {
          "label": "0.10",
          "count": 359
        },
        {
          "label": "0.20",
          "count": 240
        },
        {
          "label": "0.30",
          "count": 182
        },
        {
          "label": "0.40",
          "count": 166
        },
        {
          "label": "0.50",
          "count": 159
        },
        {
          "label": "0.60",
          "count": 182
        },
        {
          "label": "0.70",
          "count": 229
        },
        {
          "label": "0.79",
          "count": 340
        },
        {
          "label": "0.89",
          "count": 366
        }
      ]
    },
    "liveness": {
      "mean": 0.186,
      "median": 0.13,
      "min": 0.012,
      "max": 0.979,
      "std": 0.142,
      "by_language": {
        "Hindi": 0.177,
        "Malayalam": 0.171,
        "Tamil": 0.191,
        "Telugu": 0.173
      },
      "histogram": [
        {
          "label": "0.01",
          "count": 6920
        },
        {
          "label": "0.11",
          "count": 6224
        },
        {
          "label": "0.21",
          "count": 2474
        },
        {
          "label": "0.30",
          "count": 1976
        },
        {
          "label": "0.40",
          "count": 532
        },
        {
          "label": "0.50",
          "count": 306
        },
        {
          "label": "0.59",
          "count": 250
        },
        {
          "label": "0.69",
          "count": 143
        },
        {
          "label": "0.79",
          "count": 80
        },
        {
          "label": "0.88",
          "count": 41
        }
      ]
    },
    "tempo": {
      "mean": 118.001,
      "median": 115.968,
      "min": 0.0,
      "max": 207.776,
      "std": 28.187,
      "by_language": {
        "Hindi": 115.711,
        "Malayalam": 116.815,
        "Tamil": 119.012,
        "Telugu": 120.297
      },
      "histogram": [
        {
          "label": "0",
          "count": 2
        },
        {
          "label": "20",
          "count": 1
        },
        {
          "label": "41",
          "count": 35
        },
        {
          "label": "62",
          "count": 1947
        },
        {
          "label": "83",
          "count": 4812
        },
        {
          "label": "103",
          "count": 4833
        },
        {
          "label": "124",
          "count": 4113
        },
        {
          "label": "145",
          "count": 1865
        },
        {
          "label": "166",
          "count": 1130
        },
        {
          "label": "186",
          "count": 208
        }
      ]
    }
  },
  "popularity_histogram": [
    {
      "bucket": "0-10",
      "count": 10948
    },
    {
      "bucket": "10-20",
      "count": 2525
    },
    {
      "bucket": "20-30",
      "count": 1880
    },
    {
      "bucket": "30-40",
      "count": 1458
    },
    {
      "bucket": "40-50",
      "count": 1035
    },
    {
      "bucket": "50-60",
      "count": 696
    },
    {
      "bucket": "60-70",
      "count": 343
    },
    {
      "bucket": "70-80",
      "count": 65
    },
    {
      "bucket": "80-90",
      "count": 2
    },
    {
      "bucket": "90-100",
      "count": 0
    }
  ],
  "correlation": {
    "features": [
      "danceability",
      "energy",
      "loudness",
      "speechiness",
      "acousticness",
      "instrumentalness",
      "liveness",
      "valence",
      "tempo"
    ],
    "values": [
      [
        1.0,
        0.251,
        0.109,
        0.15,
        -0.306,
        -0.161,
        -0.072,
        0.484,
        -0.003
      ],
      [
        0.251,
        1.0,
        0.699,
        0.261,
        -0.558,
        -0.101,
        0.107,
        0.304,
        0.068
      ],
      [
        0.109,
        0.699,
        1.0,
        0.073,
        -0.344,
        -0.222,
        0.03,
        0.129,
        0.02
      ],
      [
        0.15,
        0.261,
        0.073,
        1.0,
        -0.074,
        -0.052,
        0.093,
        0.252,
        0.079
      ],
      [
        -0.306,
        -0.558,
        -0.344,
        -0.074,
        1.0,
        0.061,
        0.007,
        -0.042,
        -0.081
      ],
      [
        -0.161,
        -0.101,
        -0.222,
        -0.052,
        0.061,
        1.0,
        0.016,
        -0.142,
        0.021
      ],
      [
        -0.072,
        0.107,
        0.03,
        0.093,
        0.007,
        0.016,
        1.0,
        0.053,
        -0.016
      ],
      [
        0.484,
        0.304,
        0.129,
        0.252,
        -0.042,
        -0.142,
        0.053,
        1.0,
        0.064
      ],
      [
        -0.003,
        0.068,
        0.02,
        0.079,
        -0.081,
        0.021,
        -0.016,
        0.064,
        1.0
      ]
    ]
  },
  "sample_tracks": [
    {
      "track_name": "Chuttamalle (From \"Devara Part 1\")",
      "artist_name": "Shilpa Rao, Anirudh Ravichander, Ramajogayya Sastry",
      "language": "Tamil",
      "popularity": 80,
      "mood": "Neutral",
      "artwork_url": "https://i.scdn.co/image/ab67616d0000b2736d97b3dc154dfdbe2321fb5c"
    },
    {
      "track_name": "Chaleya (From \"Jawan\")",
      "artist_name": "Anirudh Ravichander, Arijit Singh, Shilpa Rao, Kumaar",
      "language": "Tamil",
      "popularity": 77,
      "mood": "Neutral",
      "artwork_url": "https://i.scdn.co/image/ab67616d0000b27360dbbb589dff0c57a3a4ffb2"
    },
    {
      "track_name": "Satranga (From \"ANIMAL\")",
      "artist_name": "Arijit Singh, Shreyas Puranik, Siddharth - Garima",
      "language": "Hindi",
      "popularity": 83,
      "mood": "Neutral",
      "artwork_url": "https://i.scdn.co/image/ab67616d0000b273021d7017f73387b008eab271"
    },
    {
      "track_name": "O Maahi (From \"Dunki\")",
      "artist_name": "Pritam, Arijit Singh, Irshad Kamil",
      "language": "Hindi",
      "popularity": 78,
      "mood": "Neutral",
      "artwork_url": "https://i.scdn.co/image/ab67616d0000b2737506d87e6489c5a93c042523"
    },
    {
      "track_name": "Fear Song (From \"Devara Part 1\") [Telugu]",
      "artist_name": "Anirudh Ravichander, Ramajogayya Sastry",
      "language": "Telugu",
      "popularity": 66,
      "mood": "Neutral",
      "artwork_url": "https://i.scdn.co/image/ab67616d0000b2738591a24a47e09545b988f9b2"
    },
    {
      "track_name": "Kumkumala (From \"Brahmastra (Telugu)\")",
      "artist_name": "Pritam, Sid Sriram",
      "language": "Telugu",
      "popularity": 59,
      "mood": "Neutral",
      "artwork_url": "https://i.scdn.co/image/ab67616d0000b2737d1e201f2eaa979f4c4c0fd2"
    },
    {
      "track_name": "Neenaade Naa",
      "artist_name": "Thaman S, Armaan Malik, Shreya Ghoshal",
      "language": "Malayalam",
      "popularity": 53,
      "mood": "Neutral",
      "artwork_url": "https://i.scdn.co/image/ab67616d0000b273aafa12ca0fd49984c12964ed"
    },
    {
      "track_name": "Kesariya Rangu (From \"Brahmastra (Kannada)\")",
      "artist_name": "Pritam, Sanjith Hegde, Sid Sriram",
      "language": "Malayalam",
      "popularity": 50,
      "mood": "Sad",
      "artwork_url": "https://i.scdn.co/image/ab67616d0000b273b9244d3695625d38970bcb39"
    }
  ],
  "rec_example": {
    "seed": {
      "track_name": "Satranga (From \"ANIMAL\")",
      "artist_name": "Arijit Singh, Shreyas Puranik, Siddharth - Garima",
      "language": "Hindi",
      "mood": "Neutral"
    },
    "neighbors": [
      {
        "track_name": "Satranga",
        "artist_name": "Arijit Singh, Shreyas Puranik, Siddharth - Garima",
        "language": "Hindi",
        "mood": "Neutral",
        "similarity": 100.0
      },
      {
        "track_name": "Satranga (From \"Animal\")",
        "artist_name": "Arijit Singh",
        "language": "Hindi",
        "mood": "Neutral",
        "similarity": 100.0
      },
      {
        "track_name": "Murshida (From \"Begum Jaan\")",
        "artist_name": "Arijit Singh, Anu Malik",
        "language": "Hindi",
        "mood": "Neutral",
        "similarity": 95.8
      },
      {
        "track_name": "Ye Kadupu Panto",
        "artist_name": "Anirudh Ravichander, Vijay Yesudas, Vennelakanti",
        "language": "Tamil",
        "mood": "Neutral",
        "similarity": 95.6
      },
      {
        "track_name": "Paruruvaya Pirappara",
        "artist_name": "Saindhavi",
        "language": "Tamil",
        "mood": "Neutral",
        "similarity": 95.4
      },
      {
        "track_name": "Rehem Kar Ay Khuda",
        "artist_name": "Javed Ali Javed",
        "language": "Hindi",
        "mood": "Sad",
        "similarity": 95.1
      }
    ]
  }
};
