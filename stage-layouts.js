/* Explicit coordinates: row/column are zero based. Puzzle/RNG versions are
 * separate from rating revisions so score tuning never changes a saved board. */
(function(root){
 const stages=[
  {
    "stage": 21,
    "version": "gardens-gimmicks-2.1-thaw",
    "region": "alps",
    "shape": "RECT",
    "mask": [
      "111111",
      "111111",
      "111111",
      "111111",
      "111111",
      "111111"
    ],
    "rocks": [],
    "fountains": [],
    "ice": [
      {
        "r": 2,
        "c": 1,
        "layers": 1
      },
      {
        "r": 1,
        "c": 4,
        "layers": 1
      },
      {
        "r": 4,
        "c": 4,
        "layers": 1
      }
    ],
    "vines": [],
    "locks": [],
    "stars": [],
    "rotors": [],
    "period": 0,
    "moves": 24,
    "colors": [
      [
        0,
        5
      ],
      [
        1,
        5
      ]
    ],
    "par": 3210,
    "onboarding": "ice",
    "intro": {
      "target": [
        2,
        2
      ],
      "direction": "E",
      "match": [
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ]
      ],
      "color": 0
    }
  },
  {
    "stage": 22,
    "version": "gardens-gimmicks-2.1-thaw",
    "region": "alps",
    "shape": "RECT",
    "mask": [
      "111111",
      "111111",
      "111111",
      "111111",
      "111111",
      "111111"
    ],
    "rocks": [],
    "fountains": [],
    "ice": [
      {
        "r": 4,
        "c": 0,
        "layers": 1
      },
      {
        "r": 3,
        "c": 1,
        "layers": 1
      },
      {
        "r": 4,
        "c": 2,
        "layers": 1
      },
      {
        "r": 2,
        "c": 0,
        "layers": 1
      },
      {
        "r": 2,
        "c": 1,
        "layers": 1
      }
    ],
    "vines": [],
    "locks": [],
    "stars": [],
    "rotors": [],
    "period": 0,
    "moves": 24,
    "colors": [
      [
        0,
        5
      ],
      [
        1,
        5
      ]
    ],
    "par": 3280,
    "onboarding": null,
    "intro": {
      "target": [
        4,
        1
      ],
      "direction": "E",
      "match": [
        [
          4,
          0
        ],
        [
          4,
          1
        ],
        [
          4,
          2
        ]
      ],
      "color": 0
    }
  },
  {
    "stage": 23,
    "version": "gardens-gimmicks-2.1-thaw",
    "region": "alps",
    "shape": "RECT",
    "mask": [
      "111111",
      "111111",
      "111111",
      "111111",
      "111111",
      "111111"
    ],
    "rocks": [],
    "fountains": [],
    "ice": [
      {
        "r": 4,
        "c": 0,
        "layers": 1
      },
      {
        "r": 3,
        "c": 1,
        "layers": 1
      },
      {
        "r": 4,
        "c": 2,
        "layers": 1
      },
      {
        "r": 2,
        "c": 0,
        "layers": 1
      },
      {
        "r": 2,
        "c": 1,
        "layers": 1
      },
      {
        "r": 3,
        "c": 4,
        "layers": 1
      },
      {
        "r": 5,
        "c": 4,
        "layers": 1
      }
    ],
    "vines": [],
    "locks": [],
    "stars": [],
    "rotors": [],
    "period": 0,
    "moves": 23,
    "colors": [
      [
        0,
        6
      ],
      [
        1,
        6
      ]
    ],
    "par": 3140,
    "onboarding": null,
    "intro": {
      "target": [
        4,
        1
      ],
      "direction": "E",
      "match": [
        [
          4,
          0
        ],
        [
          4,
          1
        ],
        [
          4,
          2
        ]
      ],
      "color": 0
    }
  },
  {
    "stage": 24,
    "version": "gardens-gimmicks-2.1-thaw",
    "region": "alps",
    "shape": "RECT",
    "mask": [
      "111111",
      "111111",
      "111111",
      "111111",
      "111111",
      "111111"
    ],
    "rocks": [
      [
        1,
        0
      ]
    ],
    "fountains": [],
    "ice": [
      {
        "r": 4,
        "c": 0,
        "layers": 1
      },
      {
        "r": 3,
        "c": 1,
        "layers": 1
      },
      {
        "r": 4,
        "c": 2,
        "layers": 1
      },
      {
        "r": 2,
        "c": 0,
        "layers": 1
      },
      {
        "r": 2,
        "c": 1,
        "layers": 1
      }
    ],
    "vines": [],
    "locks": [],
    "stars": [],
    "rotors": [],
    "period": 0,
    "moves": 25,
    "colors": [
      [
        0,
        5
      ],
      [
        1,
        5
      ]
    ],
    "par": 3210,
    "onboarding": "rock",
    "intro": {
      "target": [
        4,
        1
      ],
      "direction": "E",
      "match": [
        [
          4,
          0
        ],
        [
          4,
          1
        ],
        [
          4,
          2
        ]
      ],
      "color": 0
    }
  },
  {
    "stage": 25,
    "version": "gardens-gimmicks-2.1-thaw",
    "region": "alps",
    "shape": "RECT",
    "mask": [
      "111111",
      "111111",
      "111111",
      "111111",
      "111111",
      "111111"
    ],
    "rocks": [
      [
        1,
        0
      ],
      [
        1,
        5
      ]
    ],
    "fountains": [],
    "ice": [
      {
        "r": 4,
        "c": 0,
        "layers": 1
      },
      {
        "r": 3,
        "c": 1,
        "layers": 1
      },
      {
        "r": 4,
        "c": 2,
        "layers": 1
      },
      {
        "r": 2,
        "c": 0,
        "layers": 1
      },
      {
        "r": 2,
        "c": 1,
        "layers": 1
      },
      {
        "r": 3,
        "c": 4,
        "layers": 1
      },
      {
        "r": 5,
        "c": 4,
        "layers": 1
      }
    ],
    "vines": [],
    "locks": [],
    "stars": [],
    "rotors": [],
    "period": 0,
    "moves": 25,
    "colors": [
      [
        0,
        6
      ],
      [
        1,
        6
      ]
    ],
    "par": 3310,
    "onboarding": null,
    "intro": {
      "target": [
        4,
        1
      ],
      "direction": "E",
      "match": [
        [
          4,
          0
        ],
        [
          4,
          1
        ],
        [
          4,
          2
        ]
      ],
      "color": 0
    }
  },
  {
    "stage": 26,
    "version": "gardens-gimmicks-2.1-thaw",
    "region": "alps",
    "shape": "RECT",
    "mask": [
      "111111",
      "111111",
      "111111",
      "111111",
      "111111",
      "111111"
    ],
    "rocks": [
      [
        1,
        0
      ],
      [
        1,
        5
      ]
    ],
    "fountains": [],
    "ice": [
      {
        "r": 4,
        "c": 0,
        "layers": 1
      },
      {
        "r": 3,
        "c": 1,
        "layers": 1
      },
      {
        "r": 4,
        "c": 2,
        "layers": 1
      },
      {
        "r": 2,
        "c": 0,
        "layers": 1
      },
      {
        "r": 2,
        "c": 1,
        "layers": 1
      },
      {
        "r": 3,
        "c": 4,
        "layers": 1
      },
      {
        "r": 5,
        "c": 4,
        "layers": 1
      },
      {
        "r": 5,
        "c": 2,
        "layers": 1
      },
      {
        "r": 2,
        "c": 4,
        "layers": 1
      }
    ],
    "vines": [],
    "locks": [],
    "stars": [],
    "rotors": [],
    "period": 0,
    "moves": 24,
    "colors": [
      [
        0,
        6
      ],
      [
        1,
        6
      ]
    ],
    "par": 3050,
    "onboarding": null,
    "intro": {
      "target": [
        4,
        1
      ],
      "direction": "E",
      "match": [
        [
          4,
          0
        ],
        [
          4,
          1
        ],
        [
          4,
          2
        ]
      ],
      "color": 0
    }
  },
  {
    "stage": 27,
    "version": "gardens-gimmicks-2.1-thaw",
    "region": "alps",
    "shape": "STEP",
    "mask": [
      "111100",
      "111100",
      "111110",
      "111110",
      "111111",
      "111111"
    ],
    "rocks": [],
    "fountains": [],
    "ice": [
      {
        "r": 4,
        "c": 0,
        "layers": 1
      },
      {
        "r": 3,
        "c": 1,
        "layers": 1
      },
      {
        "r": 4,
        "c": 2,
        "layers": 1
      },
      {
        "r": 2,
        "c": 0,
        "layers": 1
      },
      {
        "r": 2,
        "c": 1,
        "layers": 1
      },
      {
        "r": 3,
        "c": 4,
        "layers": 1
      }
    ],
    "vines": [],
    "locks": [],
    "stars": [],
    "rotors": [],
    "period": 0,
    "moves": 25,
    "colors": [
      [
        0,
        5
      ],
      [
        1,
        5
      ]
    ],
    "par": 3170,
    "onboarding": null,
    "intro": {
      "target": [
        4,
        1
      ],
      "direction": "E",
      "match": [
        [
          4,
          0
        ],
        [
          4,
          1
        ],
        [
          4,
          2
        ]
      ],
      "color": 0
    }
  },
  {
    "stage": 28,
    "version": "gardens-gimmicks-2.1-thaw",
    "region": "alps",
    "shape": "STEP",
    "mask": [
      "111100",
      "111100",
      "111110",
      "111110",
      "111111",
      "111111"
    ],
    "rocks": [],
    "fountains": [],
    "ice": [
      {
        "r": 4,
        "c": 0,
        "layers": 2
      },
      {
        "r": 3,
        "c": 1,
        "layers": 1
      },
      {
        "r": 4,
        "c": 2,
        "layers": 1
      },
      {
        "r": 2,
        "c": 0,
        "layers": 2
      },
      {
        "r": 2,
        "c": 1,
        "layers": 1
      },
      {
        "r": 3,
        "c": 4,
        "layers": 1
      }
    ],
    "vines": [],
    "locks": [],
    "stars": [],
    "rotors": [],
    "period": 0,
    "moves": 26,
    "colors": [
      [
        0,
        5
      ],
      [
        1,
        5
      ]
    ],
    "par": 3270,
    "onboarding": "thick",
    "intro": {
      "target": [
        4,
        1
      ],
      "direction": "E",
      "match": [
        [
          4,
          0
        ],
        [
          4,
          1
        ],
        [
          4,
          2
        ]
      ],
      "color": 0
    }
  },
  {
    "stage": 29,
    "version": "gardens-gimmicks-2.1-thaw",
    "region": "alps",
    "shape": "VALLEY",
    "mask": [
      "110011",
      "110011",
      "111111",
      "111111",
      "111111",
      "111111"
    ],
    "rocks": [
      [
        2,
        2
      ]
    ],
    "fountains": [],
    "ice": [
      {
        "r": 4,
        "c": 0,
        "layers": 2
      },
      {
        "r": 3,
        "c": 1,
        "layers": 2
      },
      {
        "r": 4,
        "c": 2,
        "layers": 2
      },
      {
        "r": 0,
        "c": 0,
        "layers": 1
      },
      {
        "r": 0,
        "c": 5,
        "layers": 1
      },
      {
        "r": 3,
        "c": 4,
        "layers": 1
      },
      {
        "r": 5,
        "c": 4,
        "layers": 1
      },
      {
        "r": 5,
        "c": 2,
        "layers": 1
      }
    ],
    "vines": [],
    "locks": [],
    "stars": [],
    "rotors": [],
    "period": 0,
    "moves": 26,
    "colors": [
      [
        0,
        6
      ],
      [
        1,
        6
      ]
    ],
    "par": 3040,
    "onboarding": null,
    "intro": {
      "target": [
        4,
        1
      ],
      "direction": "E",
      "match": [
        [
          4,
          0
        ],
        [
          4,
          1
        ],
        [
          4,
          2
        ]
      ],
      "color": 0
    }
  },
  {
    "stage": 30,
    "version": "gardens-gimmicks-2.1-thaw",
    "region": "alps",
    "shape": "VALLEY",
    "mask": [
      "110011",
      "110011",
      "111111",
      "111111",
      "111111",
      "111111"
    ],
    "rocks": [
      [
        2,
        2
      ],
      [
        2,
        3
      ]
    ],
    "fountains": [],
    "ice": [
      {
        "r": 4,
        "c": 0,
        "layers": 2
      },
      {
        "r": 3,
        "c": 1,
        "layers": 2
      },
      {
        "r": 4,
        "c": 2,
        "layers": 2
      },
      {
        "r": 0,
        "c": 0,
        "layers": 2
      },
      {
        "r": 0,
        "c": 5,
        "layers": 1
      },
      {
        "r": 3,
        "c": 4,
        "layers": 1
      },
      {
        "r": 5,
        "c": 4,
        "layers": 1
      },
      {
        "r": 5,
        "c": 2,
        "layers": 1
      },
      {
        "r": 2,
        "c": 4,
        "layers": 1
      },
      {
        "r": 5,
        "c": 0,
        "layers": 1
      }
    ],
    "vines": [],
    "locks": [],
    "stars": [],
    "rotors": [],
    "period": 0,
    "moves": 27,
    "colors": [
      [
        0,
        6
      ],
      [
        1,
        6
      ]
    ],
    "par": 2820,
    "onboarding": null,
    "intro": {
      "target": [
        4,
        1
      ],
      "direction": "E",
      "match": [
        [
          4,
          0
        ],
        [
          4,
          1
        ],
        [
          4,
          2
        ]
      ],
      "color": 0
    }
  },
  {
    "stage": 31,
    "version": "gardens-gimmicks-2.1-thaw",
    "region": "royal",
    "shape": "RECT",
    "mask": [
      "111111",
      "111111",
      "111111",
      "111111",
      "111111",
      "111111"
    ],
    "rocks": [],
    "fountains": [],
    "ice": [],
    "vines": [
      [
        5,
        1
      ],
      [
        0,
        1
      ],
      [
        1,
        4
      ]
    ],
    "locks": [],
    "stars": [],
    "rotors": [],
    "period": 0,
    "moves": 24,
    "colors": [
      [
        0,
        5
      ],
      [
        1,
        5
      ]
    ],
    "par": 3360,
    "onboarding": "vine",
    "intro": {
      "target": [
        4,
        1
      ],
      "direction": "E",
      "match": [
        [
          4,
          0
        ],
        [
          4,
          1
        ],
        [
          4,
          2
        ]
      ],
      "color": 0
    }
  },
  {
    "stage": 32,
    "version": "gardens-gimmicks-2.1-thaw",
    "region": "royal",
    "shape": "RECT",
    "mask": [
      "111111",
      "111111",
      "111111",
      "111111",
      "111111",
      "111111"
    ],
    "rocks": [],
    "fountains": [],
    "ice": [],
    "vines": [
      [
        5,
        1
      ],
      [
        0,
        1
      ],
      [
        1,
        4
      ],
      [
        5,
        4
      ],
      [
        2,
        0
      ]
    ],
    "locks": [],
    "stars": [],
    "rotors": [],
    "period": 0,
    "moves": 24,
    "colors": [
      [
        0,
        5
      ],
      [
        1,
        5
      ]
    ],
    "par": 3310,
    "onboarding": null,
    "intro": {
      "target": [
        4,
        1
      ],
      "direction": "E",
      "match": [
        [
          4,
          0
        ],
        [
          4,
          1
        ],
        [
          4,
          2
        ]
      ],
      "color": 0
    }
  },
  {
    "stage": 33,
    "version": "gardens-gimmicks-2.1-thaw",
    "region": "royal",
    "shape": "RECT",
    "mask": [
      "111111",
      "111111",
      "111111",
      "111111",
      "111111",
      "111111"
    ],
    "rocks": [],
    "fountains": [],
    "ice": [],
    "vines": [
      [
        5,
        1
      ],
      [
        0,
        1
      ],
      [
        1,
        4
      ],
      [
        5,
        4
      ],
      [
        2,
        0
      ],
      [
        3,
        5
      ],
      [
        0,
        4
      ]
    ],
    "locks": [],
    "stars": [],
    "rotors": [],
    "period": 0,
    "moves": 23,
    "colors": [
      [
        0,
        6
      ],
      [
        1,
        6
      ]
    ],
    "par": 3150,
    "onboarding": null,
    "intro": {
      "target": [
        4,
        1
      ],
      "direction": "E",
      "match": [
        [
          4,
          0
        ],
        [
          4,
          1
        ],
        [
          4,
          2
        ]
      ],
      "color": 0
    }
  },
  {
    "stage": 34,
    "version": "gardens-gimmicks-2.1-thaw",
    "region": "royal",
    "shape": "RECT",
    "mask": [
      "111111",
      "111111",
      "111111",
      "111111",
      "111111",
      "111111"
    ],
    "rocks": [],
    "fountains": [],
    "ice": [],
    "vines": [],
    "locks": [
      {
        "id": "A",
        "key": [
          4,
          1
        ],
        "doors": [
          [
            0,
            0
          ]
        ]
      }
    ],
    "stars": [],
    "rotors": [],
    "period": 0,
    "moves": 25,
    "colors": [
      [
        0,
        5
      ],
      [
        1,
        5
      ]
    ],
    "par": 3390,
    "onboarding": "key",
    "intro": {
      "target": [
        4,
        1
      ],
      "direction": "E",
      "match": [
        [
          4,
          0
        ],
        [
          4,
          1
        ],
        [
          4,
          2
        ]
      ],
      "color": 0
    }
  },
  {
    "stage": 35,
    "version": "gardens-gimmicks-2.1-thaw",
    "region": "royal",
    "shape": "RECT",
    "mask": [
      "111111",
      "111111",
      "111111",
      "111111",
      "111111",
      "111111"
    ],
    "rocks": [],
    "fountains": [],
    "ice": [],
    "vines": [
      [
        5,
        1
      ],
      [
        0,
        1
      ],
      [
        1,
        4
      ]
    ],
    "locks": [
      {
        "id": "A",
        "key": [
          4,
          1
        ],
        "doors": [
          [
            0,
            0
          ]
        ]
      }
    ],
    "stars": [],
    "rotors": [],
    "period": 0,
    "moves": 25,
    "colors": [
      [
        0,
        5
      ],
      [
        1,
        5
      ]
    ],
    "par": 3390,
    "onboarding": null,
    "intro": {
      "target": [
        4,
        1
      ],
      "direction": "E",
      "match": [
        [
          4,
          0
        ],
        [
          4,
          1
        ],
        [
          4,
          2
        ]
      ],
      "color": 0
    }
  },
  {
    "stage": 36,
    "version": "gardens-gimmicks-2.1-thaw",
    "region": "royal",
    "shape": "RECT",
    "mask": [
      "111111",
      "111111",
      "111111",
      "111111",
      "111111",
      "111111"
    ],
    "rocks": [],
    "fountains": [],
    "ice": [],
    "vines": [
      [
        5,
        1
      ],
      [
        0,
        1
      ],
      [
        1,
        4
      ]
    ],
    "locks": [
      {
        "id": "A",
        "key": [
          4,
          1
        ],
        "doors": [
          [
            0,
            0
          ]
        ]
      },
      {
        "id": "B",
        "key": [
          4,
          4
        ],
        "doors": [
          [
            0,
            5
          ]
        ]
      }
    ],
    "stars": [],
    "rotors": [],
    "period": 0,
    "moves": 26,
    "colors": [
      [
        0,
        6
      ],
      [
        1,
        6
      ]
    ],
    "par": 3500,
    "onboarding": null,
    "intro": {
      "target": [
        4,
        1
      ],
      "direction": "E",
      "match": [
        [
          4,
          0
        ],
        [
          4,
          1
        ],
        [
          4,
          2
        ]
      ],
      "color": 0
    }
  },
  {
    "stage": 37,
    "version": "gardens-gimmicks-2.1-thaw",
    "region": "royal",
    "shape": "FOUNTAIN",
    "mask": [
      "111111",
      "111111",
      "110011",
      "110011",
      "111111",
      "111111"
    ],
    "rocks": [],
    "fountains": [
      [
        2,
        2
      ],
      [
        2,
        3
      ],
      [
        3,
        2
      ],
      [
        3,
        3
      ]
    ],
    "ice": [],
    "vines": [
      [
        5,
        1
      ],
      [
        0,
        1
      ],
      [
        1,
        4
      ],
      [
        5,
        4
      ]
    ],
    "locks": [
      {
        "id": "A",
        "key": [
          4,
          1
        ],
        "doors": [
          [
            0,
            0
          ]
        ]
      }
    ],
    "stars": [],
    "rotors": [],
    "period": 0,
    "moves": 27,
    "colors": [
      [
        0,
        5
      ],
      [
        1,
        5
      ]
    ],
    "par": 3220,
    "onboarding": null,
    "intro": {
      "target": [
        4,
        1
      ],
      "direction": "E",
      "match": [
        [
          4,
          0
        ],
        [
          4,
          1
        ],
        [
          4,
          2
        ]
      ],
      "color": 0
    }
  },
  {
    "stage": 38,
    "version": "gardens-gimmicks-2.1-thaw",
    "region": "royal",
    "shape": "FOUNTAIN",
    "mask": [
      "111111",
      "111111",
      "110011",
      "110011",
      "111111",
      "111111"
    ],
    "rocks": [],
    "fountains": [
      [
        2,
        2
      ],
      [
        2,
        3
      ],
      [
        3,
        2
      ],
      [
        3,
        3
      ]
    ],
    "ice": [],
    "vines": [
      [
        5,
        1
      ],
      [
        0,
        1
      ],
      [
        1,
        4
      ],
      [
        5,
        4
      ],
      [
        2,
        0
      ]
    ],
    "locks": [
      {
        "id": "A",
        "key": [
          4,
          1
        ],
        "doors": [
          [
            0,
            0
          ]
        ]
      },
      {
        "id": "B",
        "key": [
          4,
          4
        ],
        "doors": [
          [
            0,
            5
          ]
        ]
      }
    ],
    "stars": [],
    "rotors": [],
    "period": 0,
    "moves": 27,
    "colors": [
      [
        0,
        6
      ],
      [
        1,
        6
      ]
    ],
    "par": 3210,
    "onboarding": null,
    "intro": {
      "target": [
        4,
        1
      ],
      "direction": "E",
      "match": [
        [
          4,
          0
        ],
        [
          4,
          1
        ],
        [
          4,
          2
        ]
      ],
      "color": 0
    }
  },
  {
    "stage": 39,
    "version": "gardens-gimmicks-2.1-thaw",
    "region": "royal",
    "shape": "FOUNTAIN",
    "mask": [
      "111111",
      "111111",
      "110011",
      "110011",
      "111111",
      "111111"
    ],
    "rocks": [],
    "fountains": [
      [
        2,
        2
      ],
      [
        2,
        3
      ],
      [
        3,
        2
      ],
      [
        3,
        3
      ]
    ],
    "ice": [],
    "vines": [
      [
        5,
        1
      ],
      [
        0,
        1
      ],
      [
        1,
        4
      ],
      [
        5,
        4
      ],
      [
        2,
        0
      ]
    ],
    "locks": [
      {
        "id": "A",
        "key": [
          4,
          1
        ],
        "doors": [
          [
            0,
            0
          ]
        ]
      },
      {
        "id": "B",
        "key": [
          0,
          0
        ],
        "doors": [
          [
            0,
            5
          ]
        ]
      }
    ],
    "stars": [],
    "rotors": [],
    "period": 0,
    "moves": 28,
    "colors": [
      [
        0,
        6
      ],
      [
        1,
        6
      ]
    ],
    "par": 3310,
    "onboarding": null,
    "intro": {
      "target": [
        4,
        1
      ],
      "direction": "E",
      "match": [
        [
          4,
          0
        ],
        [
          4,
          1
        ],
        [
          4,
          2
        ]
      ],
      "color": 0
    }
  },
  {
    "stage": 40,
    "version": "gardens-gimmicks-2.1-thaw",
    "region": "royal",
    "shape": "FOUNTAIN",
    "mask": [
      "111111",
      "111111",
      "110011",
      "110011",
      "111111",
      "111111"
    ],
    "rocks": [],
    "fountains": [
      [
        2,
        2
      ],
      [
        2,
        3
      ],
      [
        3,
        2
      ],
      [
        3,
        3
      ]
    ],
    "ice": [],
    "vines": [
      [
        5,
        1
      ],
      [
        0,
        1
      ],
      [
        1,
        4
      ],
      [
        5,
        4
      ],
      [
        2,
        0
      ],
      [
        3,
        5
      ]
    ],
    "locks": [
      {
        "id": "A",
        "key": [
          4,
          1
        ],
        "doors": [
          [
            0,
            0
          ]
        ]
      },
      {
        "id": "B",
        "key": [
          0,
          0
        ],
        "doors": [
          [
            0,
            5
          ]
        ]
      },
      {
        "id": "C",
        "key": [
          5,
          3
        ],
        "doors": [
          [
            5,
            0
          ]
        ]
      }
    ],
    "stars": [],
    "rotors": [],
    "period": 0,
    "moves": 29,
    "colors": [
      [
        0,
        6
      ],
      [
        1,
        6
      ]
    ],
    "par": 3450,
    "onboarding": null,
    "intro": {
      "target": [
        4,
        1
      ],
      "direction": "E",
      "match": [
        [
          4,
          0
        ],
        [
          4,
          1
        ],
        [
          4,
          2
        ]
      ],
      "color": 0
    }
  },
  {
    "stage": 41,
    "version": "gardens-gimmicks-2.2-astral",
    "region": "astral",
    "shape": "RECT",
    "mask": [
      "111111",
      "111111",
      "111111",
      "111111",
      "111111",
      "111111"
    ],
    "rocks": [],
    "fountains": [],
    "ice": [],
    "vines": [],
    "locks": [],
    "stars": [
      [
        4,
        1
      ],
      [
        4,
        2
      ],
      [
        4,
        3
      ],
      [
        1,
        4
      ]
    ],
    "rotors": [],
    "period": 0,
    "moves": 24,
    "colors": [
      [
        0,
        5
      ],
      [
        1,
        5
      ]
    ],
    "par": 3380,
    "onboarding": "star",
    "intro": {
      "target": [
        4,
        2
      ],
      "direction": "W",
      "match": [
        [
          4,
          1
        ],
        [
          4,
          2
        ],
        [
          4,
          3
        ]
      ],
      "color": 0
    }
  },
  {
    "stage": 42,
    "version": "gardens-gimmicks-2.2-astral",
    "region": "astral",
    "shape": "RECT",
    "mask": [
      "111111",
      "111111",
      "111111",
      "111111",
      "111111",
      "111111"
    ],
    "rocks": [],
    "fountains": [],
    "ice": [],
    "vines": [],
    "locks": [],
    "stars": [
      [
        0,
        1
      ],
      [
        1,
        1
      ],
      [
        2,
        1
      ],
      [
        4,
        4
      ],
      [
        5,
        4
      ]
    ],
    "rotors": [],
    "period": 0,
    "moves": 24,
    "colors": [
      [
        0,
        5
      ],
      [
        1,
        5
      ]
    ],
    "par": 3190,
    "onboarding": null,
    "intro": {
      "target": [
        1,
        1
      ],
      "direction": "S",
      "match": [
        [
          0,
          1
        ],
        [
          1,
          1
        ],
        [
          2,
          1
        ]
      ],
      "color": 1
    }
  },
  {
    "stage": 43,
    "version": "gardens-gimmicks-2.2-astral",
    "region": "astral",
    "shape": "RECT",
    "mask": [
      "111111",
      "111111",
      "111111",
      "111111",
      "111111",
      "111111"
    ],
    "rocks": [],
    "fountains": [],
    "ice": [],
    "vines": [],
    "locks": [],
    "stars": [
      [
        1,
        3
      ],
      [
        2,
        3
      ],
      [
        3,
        3
      ],
      [
        5,
        0
      ]
    ],
    "rotors": [
      {
        "r": 2,
        "c": 3,
        "direction": "N"
      }
    ],
    "period": 3,
    "moves": 26,
    "colors": [
      [
        0,
        5
      ],
      [
        1,
        5
      ]
    ],
    "par": 3570,
    "onboarding": "rotor",
    "intro": {
      "target": [
        2,
        3
      ],
      "direction": "N",
      "match": [
        [
          1,
          3
        ],
        [
          2,
          3
        ],
        [
          3,
          3
        ]
      ],
      "color": 0
    }
  },
  {
    "stage": 44,
    "version": "gardens-gimmicks-2.2-astral",
    "region": "astral",
    "shape": "RECT",
    "mask": [
      "111111",
      "111111",
      "111111",
      "111111",
      "111111",
      "111111"
    ],
    "rocks": [],
    "fountains": [],
    "ice": [],
    "vines": [],
    "locks": [],
    "stars": [
      [
        1,
        0
      ],
      [
        1,
        1
      ],
      [
        1,
        2
      ],
      [
        3,
        4
      ],
      [
        4,
        4
      ],
      [
        5,
        4
      ]
    ],
    "rotors": [
      {
        "r": 1,
        "c": 1,
        "direction": "E"
      },
      {
        "r": 4,
        "c": 4,
        "direction": "N"
      }
    ],
    "period": 3,
    "moves": 26,
    "colors": [
      [
        0,
        5
      ],
      [
        1,
        5
      ]
    ],
    "par": 3630,
    "onboarding": null,
    "intro": {
      "target": [
        1,
        1
      ],
      "direction": "E",
      "match": [
        [
          1,
          0
        ],
        [
          1,
          1
        ],
        [
          1,
          2
        ]
      ],
      "color": 1
    }
  },
  {
    "stage": 45,
    "version": "gardens-gimmicks-2.2-astral",
    "region": "astral",
    "shape": "RECT",
    "mask": [
      "111111",
      "111111",
      "111111",
      "111111",
      "111111",
      "111111"
    ],
    "rocks": [],
    "fountains": [],
    "ice": [],
    "vines": [],
    "locks": [],
    "stars": [
      [
        0,
        1
      ],
      [
        0,
        4
      ],
      [
        2,
        0
      ],
      [
        2,
        5
      ],
      [
        4,
        0
      ],
      [
        4,
        5
      ],
      [
        5,
        2
      ]
    ],
    "rotors": [
      {
        "r": 2,
        "c": 1,
        "direction": "S"
      },
      {
        "r": 3,
        "c": 4,
        "direction": "W"
      }
    ],
    "period": 3,
    "moves": 25,
    "colors": [
      [
        0,
        6
      ],
      [
        1,
        6
      ]
    ],
    "par": 3490,
    "onboarding": null,
    "intro": {
      "target": [
        2,
        1
      ],
      "direction": "S",
      "match": [
        [
          2,
          0
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ]
      ],
      "color": 0
    }
  },
  {
    "stage": 46,
    "version": "gardens-gimmicks-2.2-astral",
    "region": "astral",
    "shape": "RECT",
    "mask": [
      "111111",
      "111111",
      "111111",
      "111111",
      "111111",
      "111111"
    ],
    "rocks": [],
    "fountains": [],
    "ice": [],
    "vines": [],
    "locks": [],
    "stars": [
      [
        0,
        2
      ],
      [
        1,
        2
      ],
      [
        2,
        2
      ],
      [
        2,
        3
      ],
      [
        2,
        4
      ],
      [
        3,
        2
      ],
      [
        4,
        2
      ],
      [
        5,
        5
      ]
    ],
    "rotors": [
      {
        "r": 2,
        "c": 2,
        "direction": "E"
      },
      {
        "r": 2,
        "c": 4,
        "direction": "S"
      },
      {
        "r": 4,
        "c": 2,
        "direction": "W"
      }
    ],
    "period": 3,
    "moves": 25,
    "colors": [
      [
        0,
        6
      ],
      [
        1,
        6
      ]
    ],
    "par": 3540,
    "onboarding": null,
    "intro": {
      "target": [
        2,
        3
      ],
      "direction": "W",
      "match": [
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ],
      "color": 1
    }
  },
  {
    "stage": 47,
    "version": "gardens-gimmicks-2.2-astral",
    "region": "astral",
    "shape": "SATELLITE",
    "mask": [
      "111111",
      "111111",
      "111111",
      "001100",
      "111111",
      "111111"
    ],
    "rocks": [],
    "fountains": [],
    "ice": [],
    "vines": [],
    "locks": [],
    "stars": [
      [
        1,
        2
      ],
      [
        2,
        2
      ],
      [
        3,
        2
      ],
      [
        3,
        3
      ],
      [
        4,
        3
      ],
      [
        5,
        3
      ]
    ],
    "rotors": [
      {
        "r": 2,
        "c": 2,
        "direction": "S"
      },
      {
        "r": 4,
        "c": 3,
        "direction": "N"
      }
    ],
    "period": 3,
    "moves": 27,
    "colors": [
      [
        0,
        5
      ],
      [
        1,
        5
      ]
    ],
    "par": 3460,
    "onboarding": null,
    "intro": {
      "target": [
        2,
        2
      ],
      "direction": "S",
      "match": [
        [
          1,
          2
        ],
        [
          2,
          2
        ],
        [
          3,
          2
        ]
      ],
      "color": 0
    }
  },
  {
    "stage": 48,
    "version": "gardens-gimmicks-2.2-astral",
    "region": "astral",
    "shape": "SATELLITE",
    "mask": [
      "111111",
      "111111",
      "111111",
      "001100",
      "111111",
      "111111"
    ],
    "rocks": [],
    "fountains": [],
    "ice": [],
    "vines": [],
    "locks": [],
    "stars": [
      [
        0,
        0
      ],
      [
        1,
        0
      ],
      [
        2,
        0
      ],
      [
        0,
        5
      ],
      [
        1,
        5
      ],
      [
        2,
        5
      ],
      [
        4,
        1
      ],
      [
        5,
        4
      ]
    ],
    "rotors": [
      {
        "r": 1,
        "c": 0,
        "direction": "E"
      },
      {
        "r": 1,
        "c": 5,
        "direction": "W"
      },
      {
        "r": 4,
        "c": 3,
        "direction": "S"
      }
    ],
    "period": 3,
    "moves": 27,
    "colors": [
      [
        0,
        6
      ],
      [
        1,
        6
      ]
    ],
    "par": 3340,
    "onboarding": null,
    "intro": {
      "target": [
        1,
        5
      ],
      "direction": "W",
      "match": [
        [
          0,
          5
        ],
        [
          1,
          5
        ],
        [
          2,
          5
        ]
      ],
      "color": 1
    }
  },
  {
    "stage": 49,
    "version": "gardens-gimmicks-2.2-astral",
    "region": "astral",
    "shape": "SATELLITE",
    "mask": [
      "111111",
      "111111",
      "111111",
      "001100",
      "111111",
      "111111"
    ],
    "rocks": [],
    "fountains": [],
    "ice": [],
    "vines": [],
    "locks": [],
    "stars": [
      [
        0,
        2
      ],
      [
        1,
        2
      ],
      [
        2,
        2
      ],
      [
        2,
        3
      ],
      [
        3,
        3
      ],
      [
        4,
        3
      ],
      [
        5,
        1
      ],
      [
        5,
        4
      ]
    ],
    "rotors": [
      {
        "r": 1,
        "c": 2,
        "direction": "S"
      },
      {
        "r": 2,
        "c": 3,
        "direction": "W"
      },
      {
        "r": 4,
        "c": 3,
        "direction": "N"
      }
    ],
    "period": 2,
    "moves": 28,
    "colors": [
      [
        0,
        6
      ],
      [
        1,
        6
      ]
    ],
    "par": 3430,
    "onboarding": null,
    "intro": {
      "target": [
        3,
        3
      ],
      "direction": "N",
      "match": [
        [
          2,
          3
        ],
        [
          3,
          3
        ],
        [
          4,
          3
        ]
      ],
      "color": 0
    }
  },
  {
    "stage": 50,
    "version": "gardens-gimmicks-2.2-astral",
    "region": "astral",
    "shape": "SATELLITE",
    "mask": [
      "111111",
      "111111",
      "111111",
      "001100",
      "111111",
      "111111"
    ],
    "rocks": [],
    "fountains": [],
    "ice": [],
    "vines": [],
    "locks": [],
    "stars": [
      [
        0,
        0
      ],
      [
        0,
        5
      ],
      [
        1,
        1
      ],
      [
        1,
        4
      ],
      [
        2,
        2
      ],
      [
        2,
        3
      ],
      [
        3,
        2
      ],
      [
        3,
        3
      ],
      [
        5,
        0
      ],
      [
        5,
        5
      ]
    ],
    "rotors": [
      {
        "r": 1,
        "c": 1,
        "direction": "E"
      },
      {
        "r": 1,
        "c": 4,
        "direction": "W"
      },
      {
        "r": 4,
        "c": 1,
        "direction": "N"
      },
      {
        "r": 4,
        "c": 4,
        "direction": "S"
      }
    ],
    "period": 2,
    "moves": 29,
    "colors": [
      [
        0,
        6
      ],
      [
        1,
        6
      ]
    ],
    "par": 3770,
    "onboarding": null,
    "intro": {
      "target": [
        4,
        4
      ],
      "direction": "S",
      "match": [
        [
          4,
          3
        ],
        [
          4,
          4
        ],
        [
          4,
          5
        ]
      ],
      "color": 1
    }
  }
];
 // First playable efficiency balance, 2026-09-23. See docs/design/stage-balance-v1.md.
 // Authored targets, not a solver median or a fraction of the move budget.
 const efficiencyActions={
  21:8,22:8,23:10,24:10,25:11,26:12,27:11,28:12,29:14,30:16,
  31:7,32:8,33:8,34:7,35:8,36:10,37:9,38:10,39:10,40:12,
  41:8,42:9,43:10,44:9,45:10,46:10,47:10,48:12,49:11,50:14
 };
 for(const d of stages)d.rating={version:'efficiency-1',efficientActions:efficiencyActions[d.stage],par:d.par};
 // Preserve the original layouts for recorded replays. The campaign uses
 // its own opening, goal and medal settings with the original seed stream.
 // [first cell of line, stride, index of rotating cube, swipe, top colour]
 const openings={
  22:[7,6,0,'S',1],23:[22,6,1,'N',0],24:[12,1,2,'W',1],
  25:[22,6,1,'W',0],26:[10,6,0,'S',1],27:[12,1,2,'N',0],
  28:[12,6,1,'S',0],29:[27,1,0,'E',1],
  31:[25,1,1,'N',0],32:[6,1,0,'E',1],33:[20,1,1,'W',0],
  34:[24,1,1,'N',0],35:[24,1,2,'S',1],36:[26,1,2,'W',0],
  37:[24,1,0,'W',1],38:[16,6,1,'S',0],39:[24,1,2,'N',1],
  40:[27,1,1,'S',0]
 };
 // Keep historic definitions and RNG keys for saved games and recorded replays.
 // A campaign revision may change targets and rating without changing dice.
 const quotas={
  31:[8,7],32:[7,7],33:[8,7],34:[7,7],35:[8,7],
  36:[8,8],37:[7,8],38:[9,8],39:[8,9],40:[9,9],
  41:[7,7],42:[7,8],43:[8,7],44:[8,9],45:[7,7],
  46:[8,8],47:[8,9],48:[8,8],49:[8,9],50:[8,8]
 };
 const speed={22:8,24:9,25:10,26:11,27:10,28:11,29:12,30:11,
  31:7,32:8,33:9,34:7,35:8,36:8,37:9,38:9,39:10,40:11,
  41:6,42:7,43:8,44:8,45:10,46:9,47:9,48:10,49:10,50:12};
 function forPlay(n){
  const d=stages.find(d=>d.stage===n);
  if(!d)return d;
  const next={...d};
  if(openings[n]){
   const [k,step,index,direction,color]=openings[n];
   const match=[0,1,2].map(i=>[Math.floor((k+i*step)/6),(k+i*step)%6]);
   next.intro={target:match[index],match,direction,color};
   next.version=d.version+'-journey1';
  }
  // Two goals meet at the pass. Keep the size of the valley, but open its
  // middle and give each wing an independent playable line on every seed.
  if(n===29||n===30){
   if(n===29)next.mask=['110011','111111','111111','111111','111111','110011'];
   const ice=(layers,cells)=>cells.map(([r,c])=>({r,c,layers}));
   if(n===29){
    // Cracking the foot of the column first lets the vertical blast finish it.
    next.rocks=[[2,3]];
    next.ice=[...ice(2,[[4,4],[1,1],[3,1]]),...ice(1,[[0,4],[2,4],[3,4],[2,0],[4,5]])];
    next.alternatives=[{target:[1,4],direction:'S',color:0,match:[[0,4],[1,4],[2,4],[3,4]]}];
   }else{
    // Keep the cross in the right wing but open the middle rows for follow-ups.
    next.rocks=[[0,2],[0,3]];
    // A cross above thick ice keeps the area bomb in range of both layers.
    next.ice=[...ice(2,[[3,3],[4,4],[1,1]]),...ice(1,[[2,5],[4,3],[3,1],[4,1],[1,4],[3,0],[4,0]])];
    next.intro={target:[3,4],direction:'N',color:1,match:[[2,4],[3,5],[3,4],[3,3],[4,4]]};
    next.alternatives=[{target:[4,2],direction:'E',color:0,match:[[4,2],[4,1],[4,0]]}];
   }
  }
  // Show the next garden's silhouette before introducing the vines.
  if(n===30||n===31)next.mask=['011110','111111','111111','111111','111111','011110'];
  if(n===31){
   // The first line frees the central vine. Both upper vines border the crown.
   next.rocks=[[2,1],[2,4]];
   next.vines=[[3,2],[1,1],[1,4]];
  }
  // Pull isolated edge objectives onto lanes shared with the next match.
  const iceShift={22:[24,9],23:[24,20],24:[24,21],25:[19,2],26:[32,21],27:[22,15],28:[22,8]}[n];
  if(iceShift){
   const [from,to]=iceShift;
   next.ice=d.ice.map(p=>p.r*6+p.c===from?{...p,r:Math.floor(to/6),c:to%6}:p);
  }
  // Keep the number and shape of the constellations, bringing the outer
  // beacons onto the bridges, columns and moving pads that can light them.
  const beacons={43:[[4,1]],48:[[4,2],[4,3]],49:[[5,2],[5,3]],50:[[5,1],[5,4]]}[n];
  if(beacons)next.stars=d.stars.slice(0,-beacons.length).concat(beacons);
  if(n===45)next.stars=d.stars.map(([r,c])=>r===4?[r,c===0?1:4]:[r,c]);
  if(quotas[n])next.colors=d.colors.map(([id],i)=>[id,quotas[n][i]]);
  if(speed[n])next.rating={...d.rating,efficientActions:speed[n]};
  if(quotas[n]||n===29||n===30||speed[n])next.version=d.version+'-journey2';
  if(n>=29&&n<=31)next.version=d.version+'-journey3';
  next.finishBomb=true;
  next.version+='-finish1';
  return next;
 }
 const api={forPlay,version:"gardens-gimmicks-2.2-astral",ratingVersion:'efficiency-1',stages,get:n=>stages.find(d=>d.stage===n)};
 if(typeof module==="object"&&module.exports)module.exports=api;else root.CubePopStages=api;
})(typeof window==="object"?window:globalThis);
