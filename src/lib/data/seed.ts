import type {
  ActivityLog,
  AIRecommendation,
  Assignment,
  AuditRecord,
  Category,
  CoreTeamMember,
  EngineeringProject,
  Order,
  Product,
  ProjectRequest,
  StockMovement,
  TeamConversation,
  TeamMessage,
} from '@/types/ecosystem';

export const SEED_CATEGORIES: Category[] = [
  { id: 'cat-res', name: 'Resistors', slug: 'resistors', description: 'Precision metal-film, SMD thick-film & wirewound resistors', sort_order: 1 },
  { id: 'cat-cap', name: 'Capacitors', slug: 'capacitors', description: 'MLCC ceramic, low-ESR electrolytic & film capacitors', sort_order: 2 },
  { id: 'cat-dio', name: 'Diodes', slug: 'diodes', description: 'Schottky barrier, Zener reference & fast-recovery rectifiers', sort_order: 3 },
  { id: 'cat-trn', name: 'Transistors', slug: 'transistors', description: 'Power MOSFETs, logic-level FETs & matched BJT arrays', sort_order: 4 },
  { id: 'cat-sen', name: 'Sensors', slug: 'sensors', description: '6-axis IMU, environmental, LiDAR ToF & current-sense ICs', sort_order: 5 },
  { id: 'cat-mcu', name: 'Microcontrollers', slug: 'microcontrollers', description: 'ARM Cortex-M4/M7, RISC-V & STM32 silicon MCUs', sort_order: 6 },
  { id: 'cat-ard', name: 'Arduino Boards', slug: 'arduino-boards', description: 'Industrial and prototyping Arduino architecture boards', sort_order: 7 },
  { id: 'cat-esp', name: 'ESP32 Boards', slug: 'esp32-boards', description: 'Dual-core Wi-Fi, BLE 5, Thread & Zigbee modules', sort_order: 8 },
  { id: 'cat-rpi', name: 'Raspberry Pi Accessories', slug: 'raspberry-pi-accessories', description: 'NVMe PCIe HATs, PoE+ shields & thermal enclosures', sort_order: 9 },
  { id: 'cat-com', name: 'Communication Modules', slug: 'communication-modules', description: 'LoRa SX1262, CAN-FD transceivers & UWB RF links', sort_order: 10 },
  { id: 'cat-pwr', name: 'Power Supplies', slug: 'power-supplies', description: 'Isolated DC-DC converters, GaN PD supplies & LDOs', sort_order: 11 },
  { id: 'cat-dev', name: 'Development Boards', slug: 'development-boards', description: 'FPGA, DSP & high-speed evaluation carrier boards', sort_order: 12 },
  { id: 'cat-kit', name: 'Electronic Kits', slug: 'electronic-kits', description: 'Laboratory soldering, bench calibration & embedded kits', sort_order: 13 },
  { id: 'cat-cst', name: 'Custom Project Products', slug: 'custom-project-products', description: 'Bespoke PCB assemblies & turnkey engineered hardware', sort_order: 14 },
];

export const SEED_PRODUCTS: Product[] = [
  {
    "id": "prod-esp32",
    "sku": "ZE-ESP-WROOM32",
    "name": "ESP32 Wi-Fi + BLE Dual-Core Board",
    "slug": "esp32-ze-esp-wroom32",
    "category_id": "cat-esp",
    "category_name": "ESP32 Boards",
    "category_slug": "esp32-boards",
    "manufacturer": "Espressif Systems",
    "short_description": "3D-inspected ESP32 Wi-Fi + BLE Dual-Core Board (3.3V (5V USB), Wi-Fi, BLE, SPI, I2C, UART).",
    "description": "Genuine ESP32 Wi-Fi + BLE Dual-Core Board from Espressif Systems. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 650,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "3.3V (5V USB)",
    "current_rating": "500 mA",
    "interface_type": "Wi-Fi, BLE, SPI, I2C, UART",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/esp32.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": true,
    "is_bestseller": true,
    "is_archived": false,
    "stock_available": 25,
    "reorder_level": 15,
    "supplier_name": "Espressif Systems",
    "warehouse_bin": "Z-01",
    "compatibility_tags": [
      "3.3V",
      "Wi-Fi"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "3.3V (5V USB)"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "500 mA"
      },
      {
        "spec_key": "Interface",
        "spec_value": "Wi-Fi, BLE, SPI, I2C, UART"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 12
  },
  {
    "id": "prod-esp8266",
    "sku": "ZE-ESP-8266",
    "name": "ESP8266 NodeMCU Wi-Fi IoT Module",
    "slug": "esp8266-ze-esp-8266",
    "category_id": "cat-esp",
    "category_name": "ESP32 Boards",
    "category_slug": "esp32-boards",
    "manufacturer": "Espressif Systems",
    "short_description": "3D-inspected ESP8266 NodeMCU Wi-Fi IoT Module (3.3V (5V USB), Wi-Fi 802.11 b/g/n, UART, SPI).",
    "description": "Genuine ESP8266 NodeMCU Wi-Fi IoT Module from Espressif Systems. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 390,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "3.3V (5V USB)",
    "current_rating": "300 mA",
    "interface_type": "Wi-Fi 802.11 b/g/n, UART, SPI",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/esp8266.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 32,
    "reorder_level": 15,
    "supplier_name": "Espressif Systems",
    "warehouse_bin": "Z-02",
    "compatibility_tags": [
      "3.3V",
      "Wi-Fi 802.11 b/g/n"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "3.3V (5V USB)"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "300 mA"
      },
      {
        "spec_key": "Interface",
        "spec_value": "Wi-Fi 802.11 b/g/n, UART, SPI"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 13
  },
  {
    "id": "prod-esp32cam",
    "sku": "ZE-ESP-CAM",
    "name": "ESP32-CAM Wi-Fi + OV2640 Camera Shield",
    "slug": "esp32cam-ze-esp-cam",
    "category_id": "cat-esp",
    "category_name": "ESP32 Boards",
    "category_slug": "esp32-boards",
    "manufacturer": "Ai-Thinker",
    "short_description": "3D-inspected ESP32-CAM Wi-Fi + OV2640 Camera Shield (5V DC (3.3V I/O), Wi-Fi, BLE, microSD, UART).",
    "description": "Genuine ESP32-CAM Wi-Fi + OV2640 Camera Shield from Ai-Thinker. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 690,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "5V DC (3.3V I/O)",
    "current_rating": "310 mA",
    "interface_type": "Wi-Fi, BLE, microSD, UART",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/camera_shield_esp32-cam__wemos_d1_mini.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": true,
    "is_bestseller": true,
    "is_archived": false,
    "stock_available": 39,
    "reorder_level": 15,
    "supplier_name": "Ai-Thinker",
    "warehouse_bin": "Z-03",
    "compatibility_tags": [
      "5V",
      "Wi-Fi"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "5V DC (3.3V I/O)"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "310 mA"
      },
      {
        "spec_key": "Interface",
        "spec_value": "Wi-Fi, BLE, microSD, UART"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 14
  },
  {
    "id": "prod-uno",
    "sku": "ZE-ARD-UNO",
    "name": "Arduino UNO Development Board",
    "slug": "uno-ze-ard-uno",
    "category_id": "cat-ard",
    "category_name": "Arduino Boards",
    "category_slug": "arduino-boards",
    "manufacturer": "Arduino S.r.l.",
    "short_description": "3D-inspected Arduino UNO Development Board (5V (7\u201312V VIN), USB-B, UART, SPI, I2C).",
    "description": "Genuine Arduino UNO Development Board from Arduino S.r.l.. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 1450,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "5V (7\u201312V VIN)",
    "current_rating": "200 mA",
    "interface_type": "USB-B, UART, SPI, I2C",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/arduino_uno.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": true,
    "is_bestseller": true,
    "is_archived": false,
    "stock_available": 46,
    "reorder_level": 15,
    "supplier_name": "Arduino S.r.l.",
    "warehouse_bin": "Z-04",
    "compatibility_tags": [
      "5V",
      "USB-B"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "5V (7\u201312V VIN)"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "200 mA"
      },
      {
        "spec_key": "Interface",
        "spec_value": "USB-B, UART, SPI, I2C"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 15
  },
  {
    "id": "prod-uno-board",
    "sku": "ZE-ARD-UNOBRD",
    "name": "Arduino UNO Prototyping Carrier",
    "slug": "uno-board-ze-ard-unobrd",
    "category_id": "cat-ard",
    "category_name": "Arduino Boards",
    "category_slug": "arduino-boards",
    "manufacturer": "Arduino S.r.l.",
    "short_description": "3D-inspected Arduino UNO Prototyping Carrier (5V (7\u201312V VIN), USB, UART, SPI, I2C).",
    "description": "Genuine Arduino UNO Prototyping Carrier from Arduino S.r.l.. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 1290,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "5V (7\u201312V VIN)",
    "current_rating": "200 mA",
    "interface_type": "USB, UART, SPI, I2C",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/arduino_uno_board.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 53,
    "reorder_level": 15,
    "supplier_name": "Arduino S.r.l.",
    "warehouse_bin": "Z-05",
    "compatibility_tags": [
      "5V",
      "USB"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "5V (7\u201312V VIN)"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "200 mA"
      },
      {
        "spec_key": "Interface",
        "spec_value": "USB, UART, SPI, I2C"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 16
  },
  {
    "id": "prod-uno-elegoo",
    "sku": "ZE-ARD-UNOR3",
    "name": "Arduino UNO R3 Lab Edition",
    "slug": "uno-elegoo-ze-ard-unor3",
    "category_id": "cat-ard",
    "category_name": "Arduino Boards",
    "category_slug": "arduino-boards",
    "manufacturer": "Elegoo / Arduino",
    "short_description": "3D-inspected Arduino UNO R3 Lab Edition (5V (7\u201312V VIN), USB-B, UART, SPI, I2C).",
    "description": "Genuine Arduino UNO R3 Lab Edition from Elegoo / Arduino. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 1350,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "5V (7\u201312V VIN)",
    "current_rating": "200 mA",
    "interface_type": "USB-B, UART, SPI, I2C",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/arduino_uno_r3_elegoo.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 60,
    "reorder_level": 15,
    "supplier_name": "Elegoo / Arduino",
    "warehouse_bin": "Z-06",
    "compatibility_tags": [
      "5V",
      "USB-B"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "5V (7\u201312V VIN)"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "200 mA"
      },
      {
        "spec_key": "Interface",
        "spec_value": "USB-B, UART, SPI, I2C"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 17
  },
  {
    "id": "prod-nano",
    "sku": "ZE-ARD-NANO",
    "name": "Arduino Nano V3 Compact MCU",
    "slug": "nano-ze-ard-nano",
    "category_id": "cat-ard",
    "category_name": "Arduino Boards",
    "category_slug": "arduino-boards",
    "manufacturer": "Arduino S.r.l.",
    "short_description": "3D-inspected Arduino Nano V3 Compact MCU (5V (7\u201312V VIN), Mini-USB, UART, SPI, I2C).",
    "description": "Genuine Arduino Nano V3 Compact MCU from Arduino S.r.l.. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 540,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "5V (7\u201312V VIN)",
    "current_rating": "150 mA",
    "interface_type": "Mini-USB, UART, SPI, I2C",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/arduino_nano_bella.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 67,
    "reorder_level": 15,
    "supplier_name": "Arduino S.r.l.",
    "warehouse_bin": "Z-07",
    "compatibility_tags": [
      "5V",
      "Mini-USB"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "5V (7\u201312V VIN)"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "150 mA"
      },
      {
        "spec_key": "Interface",
        "spec_value": "Mini-USB, UART, SPI, I2C"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 18
  },
  {
    "id": "prod-nano-shield",
    "sku": "ZE-ARD-NANOSHV",
    "name": "Arduino Nano Servo & Sensor Expansion Shield",
    "slug": "nano-shield-ze-ard-nanoshv",
    "category_id": "cat-ard",
    "category_name": "Arduino Boards",
    "category_slug": "arduino-boards",
    "manufacturer": "Z-Labs Hardware",
    "short_description": "3D-inspected Arduino Nano Servo & Sensor Expansion Shield (5V DC, PWM, I2C, UART).",
    "description": "Genuine Arduino Nano Servo & Sensor Expansion Shield from Z-Labs Hardware. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 320,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "5V DC",
    "current_rating": "2.0A Servo Rail",
    "interface_type": "PWM, I2C, UART",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/arduino_nano_servo_shield.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 74,
    "reorder_level": 15,
    "supplier_name": "Z-Labs Hardware",
    "warehouse_bin": "Z-08",
    "compatibility_tags": [
      "5V",
      "PWM"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "5V DC"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "2.0A Servo Rail"
      },
      {
        "spec_key": "Interface",
        "spec_value": "PWM, I2C, UART"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 19
  },
  {
    "id": "prod-breadboard",
    "sku": "ZE-KIT-BB830",
    "name": "830-Point Solderless Prototyping Breadboard",
    "slug": "breadboard-ze-kit-bb830",
    "category_id": "cat-kit",
    "category_name": "Electronic Kits",
    "category_slug": "electronic-kits",
    "manufacturer": "Z-Labs Prototyping",
    "short_description": "3D-inspected 830-Point Solderless Prototyping Breadboard (Up to 30V, 2.54mm Pitch Tie-Points).",
    "description": "Genuine 830-Point Solderless Prototyping Breadboard from Z-Labs Prototyping. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 190,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "Up to 30V",
    "current_rating": "1.0A",
    "interface_type": "2.54mm Pitch Tie-Points",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/arduino_breadboard_-_low_poly.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 81,
    "reorder_level": 15,
    "supplier_name": "Z-Labs Prototyping",
    "warehouse_bin": "Z-01",
    "compatibility_tags": [
      "Up",
      "2.54mm Pitch Tie-Points"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "Up to 30V"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "1.0A"
      },
      {
        "spec_key": "Interface",
        "spec_value": "2.54mm Pitch Tie-Points"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 20
  },
  {
    "id": "prod-rpi3",
    "sku": "ZE-RPI-3B",
    "name": "Raspberry Pi 3 Model B Single-Board Computer",
    "slug": "rpi3-ze-rpi-3b",
    "category_id": "cat-rpi",
    "category_name": "Raspberry Pi Accessories",
    "category_slug": "raspberry-pi-accessories",
    "manufacturer": "Raspberry Pi Foundation",
    "short_description": "3D-inspected Raspberry Pi 3 Model B Single-Board Computer (5V 2.5A Micro-USB, Wi-Fi, BLE, Ethernet, 40-Pin GPIO).",
    "description": "Genuine Raspberry Pi 3 Model B Single-Board Computer from Raspberry Pi Foundation. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 3850,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "5V 2.5A Micro-USB",
    "current_rating": "2.5A",
    "interface_type": "Wi-Fi, BLE, Ethernet, 40-Pin GPIO",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/raspberry_pi_3.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": true,
    "is_bestseller": true,
    "is_archived": false,
    "stock_available": 88,
    "reorder_level": 15,
    "supplier_name": "Raspberry Pi Foundation",
    "warehouse_bin": "Z-02",
    "compatibility_tags": [
      "5V",
      "Wi-Fi"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "5V 2.5A Micro-USB"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "2.5A"
      },
      {
        "spec_key": "Interface",
        "spec_value": "Wi-Fi, BLE, Ethernet, 40-Pin GPIO"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 21
  },
  {
    "id": "prod-rpi-core",
    "sku": "ZE-RPI-SBC",
    "name": "Raspberry Pi Embedded Compute Board",
    "slug": "rpi-core-ze-rpi-sbc",
    "category_id": "cat-rpi",
    "category_name": "Raspberry Pi Accessories",
    "category_slug": "raspberry-pi-accessories",
    "manufacturer": "Raspberry Pi Foundation",
    "short_description": "3D-inspected Raspberry Pi Embedded Compute Board (5V DC, HDMI, USB, 40-Pin GPIO).",
    "description": "Genuine Raspberry Pi Embedded Compute Board from Raspberry Pi Foundation. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 4200,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "5V DC",
    "current_rating": "3.0A",
    "interface_type": "HDMI, USB, 40-Pin GPIO",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/raspberry.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 95,
    "reorder_level": 15,
    "supplier_name": "Raspberry Pi Foundation",
    "warehouse_bin": "Z-03",
    "compatibility_tags": [
      "5V",
      "HDMI"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "5V DC"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "3.0A"
      },
      {
        "spec_key": "Interface",
        "spec_value": "HDMI, USB, 40-Pin GPIO"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 22
  },
  {
    "id": "prod-mpu6050",
    "sku": "ZE-SEN-MPU6050",
    "name": "MPU-6050 6-Axis Gyroscope + Accelerometer",
    "slug": "mpu6050-ze-sen-mpu6050",
    "category_id": "cat-sen",
    "category_name": "Sensors",
    "category_slug": "sensors",
    "manufacturer": "TDK InvenSense",
    "short_description": "3D-inspected MPU-6050 6-Axis Gyroscope + Accelerometer (3.3V \u2013 5V, I2C (400 kHz)).",
    "description": "Genuine MPU-6050 6-Axis Gyroscope + Accelerometer from TDK InvenSense. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 280,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "3.3V \u2013 5V",
    "current_rating": "3.9 mA",
    "interface_type": "I2C (400 kHz)",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/mpu_6050_free_download.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": true,
    "is_bestseller": true,
    "is_archived": false,
    "stock_available": 102,
    "reorder_level": 15,
    "supplier_name": "TDK InvenSense",
    "warehouse_bin": "Z-04",
    "compatibility_tags": [
      "3.3V",
      "I2C (400 kHz)"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "3.3V \u2013 5V"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "3.9 mA"
      },
      {
        "spec_key": "Interface",
        "spec_value": "I2C (400 kHz)"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 23
  },
  {
    "id": "prod-mpu5050",
    "sku": "ZE-SEN-MPU6050B",
    "name": "GY-521 6-Axis Inertial IMU Breakout",
    "slug": "mpu5050-ze-sen-mpu6050b",
    "category_id": "cat-sen",
    "category_name": "Sensors",
    "category_slug": "sensors",
    "manufacturer": "TDK InvenSense",
    "short_description": "3D-inspected GY-521 6-Axis Inertial IMU Breakout (3.3V \u2013 5V, I2C).",
    "description": "Genuine GY-521 6-Axis Inertial IMU Breakout from TDK InvenSense. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 295,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "3.3V \u2013 5V",
    "current_rating": "3.9 mA",
    "interface_type": "I2C",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/acelerometro_e_giroscopio_mpu5050.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 109,
    "reorder_level": 15,
    "supplier_name": "TDK InvenSense",
    "warehouse_bin": "Z-05",
    "compatibility_tags": [
      "3.3V",
      "I2C"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "3.3V \u2013 5V"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "3.9 mA"
      },
      {
        "spec_key": "Interface",
        "spec_value": "I2C"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 24
  },
  {
    "id": "prod-dht22",
    "sku": "ZE-SEN-DHT22",
    "name": "DHT22 Digital Temperature & Humidity Sensor",
    "slug": "dht22-ze-sen-dht22",
    "category_id": "cat-sen",
    "category_name": "Sensors",
    "category_slug": "sensors",
    "manufacturer": "Aosong Electronics",
    "short_description": "3D-inspected DHT22 Digital Temperature & Humidity Sensor (3.3V \u2013 5.5V, 1-Wire Digital).",
    "description": "Genuine DHT22 Digital Temperature & Humidity Sensor from Aosong Electronics. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 320,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "3.3V \u2013 5.5V",
    "current_rating": "1.5 mA",
    "interface_type": "1-Wire Digital",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/dht22_temperature_sensor_module.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 116,
    "reorder_level": 15,
    "supplier_name": "Aosong Electronics",
    "warehouse_bin": "Z-06",
    "compatibility_tags": [
      "3.3V",
      "1-Wire Digital"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "3.3V \u2013 5.5V"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "1.5 mA"
      },
      {
        "spec_key": "Interface",
        "spec_value": "1-Wire Digital"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 25
  },
  {
    "id": "prod-lm35",
    "sku": "ZE-SEN-LM35",
    "name": "LM35 Precision Centigrade Temperature Sensor",
    "slug": "lm35-ze-sen-lm35",
    "category_id": "cat-sen",
    "category_name": "Sensors",
    "category_slug": "sensors",
    "manufacturer": "Texas Instruments",
    "short_description": "3D-inspected LM35 Precision Centigrade Temperature Sensor (4V \u2013 30V, Analog (10 mV/\u00b0C)).",
    "description": "Genuine LM35 Precision Centigrade Temperature Sensor from Texas Instruments. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 120,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "4V \u2013 30V",
    "current_rating": "60 \u00b5A",
    "interface_type": "Analog (10 mV/\u00b0C)",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/sensor_de_temperatura_lm35.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 123,
    "reorder_level": 15,
    "supplier_name": "Texas Instruments",
    "warehouse_bin": "Z-07",
    "compatibility_tags": [
      "4V",
      "Analog (10 mV/\u00b0C)"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "4V \u2013 30V"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "60 \u00b5A"
      },
      {
        "spec_key": "Interface",
        "spec_value": "Analog (10 mV/\u00b0C)"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 26
  },
  {
    "id": "prod-mq135",
    "sku": "ZE-SEN-MQ135",
    "name": "MQ-135 Air Quality & Gas Sensor Module",
    "slug": "mq135-ze-sen-mq135",
    "category_id": "cat-sen",
    "category_name": "Sensors",
    "category_slug": "sensors",
    "manufacturer": "Winsen Electronics",
    "short_description": "3D-inspected MQ-135 Air Quality & Gas Sensor Module (5V DC, Analog + Digital Threshold).",
    "description": "Genuine MQ-135 Air Quality & Gas Sensor Module from Winsen Electronics. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 240,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "5V DC",
    "current_rating": "150 mA heater",
    "interface_type": "Analog + Digital Threshold",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/luchtkwaliteit_sensor_mq-135__gas_sensor_mq-135.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 130,
    "reorder_level": 15,
    "supplier_name": "Winsen Electronics",
    "warehouse_bin": "Z-08",
    "compatibility_tags": [
      "5V",
      "Analog + Digital Threshold"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "5V DC"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "150 mA heater"
      },
      {
        "spec_key": "Interface",
        "spec_value": "Analog + Digital Threshold"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 27
  },
  {
    "id": "prod-hcsr04",
    "sku": "ZE-SEN-HCSR04",
    "name": "HC-SR04 Ultrasonic Distance Sensor",
    "slug": "hcsr04-ze-sen-hcsr04",
    "category_id": "cat-sen",
    "category_name": "Sensors",
    "category_slug": "sensors",
    "manufacturer": "Z-Labs Sensors",
    "short_description": "3D-inspected HC-SR04 Ultrasonic Distance Sensor (5V DC, TRIG / ECHO Digital).",
    "description": "Genuine HC-SR04 Ultrasonic Distance Sensor from Z-Labs Sensors. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 185,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "5V DC",
    "current_rating": "15 mA",
    "interface_type": "TRIG / ECHO Digital",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/sensor_ultrasonik_3d.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 137,
    "reorder_level": 15,
    "supplier_name": "Z-Labs Sensors",
    "warehouse_bin": "Z-01",
    "compatibility_tags": [
      "5V",
      "TRIG / ECHO Digital"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "5V DC"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "15 mA"
      },
      {
        "spec_key": "Interface",
        "spec_value": "TRIG / ECHO Digital"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 28
  },
  {
    "id": "prod-hcsr04-ind",
    "sku": "ZE-SEN-HCSR04-IND",
    "name": "HC-SR04 Industrial Ultrasonic Sonar Probe",
    "slug": "hcsr04-ind-ze-sen-hcsr04-ind",
    "category_id": "cat-sen",
    "category_name": "Sensors",
    "category_slug": "sensors",
    "manufacturer": "Z-Labs Sensors",
    "short_description": "3D-inspected HC-SR04 Industrial Ultrasonic Sonar Probe (5V DC, TRIG / ECHO Digital).",
    "description": "Genuine HC-SR04 Industrial Ultrasonic Sonar Probe from Z-Labs Sensors. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 260,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "5V DC",
    "current_rating": "15 mA",
    "interface_type": "TRIG / ECHO Digital",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/3d_pbr_rusty_hc-sr04_ultrasonic_sensor.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 144,
    "reorder_level": 15,
    "supplier_name": "Z-Labs Sensors",
    "warehouse_bin": "Z-02",
    "compatibility_tags": [
      "5V",
      "TRIG / ECHO Digital"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "5V DC"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "15 mA"
      },
      {
        "spec_key": "Interface",
        "spec_value": "TRIG / ECHO Digital"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 29
  },
  {
    "id": "prod-ir-obs",
    "sku": "ZE-SEN-IROBS",
    "name": "IR Obstacle Avoidance Proximity Sensor",
    "slug": "ir-obs-ze-sen-irobs",
    "category_id": "cat-sen",
    "category_name": "Sensors",
    "category_slug": "sensors",
    "manufacturer": "Z-Labs Sensors",
    "short_description": "3D-inspected IR Obstacle Avoidance Proximity Sensor (3.3V \u2013 5V, Digital Comparator OUT).",
    "description": "Genuine IR Obstacle Avoidance Proximity Sensor from Z-Labs Sensors. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 95,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "3.3V \u2013 5V",
    "current_rating": "20 mA",
    "interface_type": "Digital Comparator OUT",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/infrared_sensor_ir_sensor.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 31,
    "reorder_level": 15,
    "supplier_name": "Z-Labs Sensors",
    "warehouse_bin": "Z-03",
    "compatibility_tags": [
      "3.3V",
      "Digital Comparator OUT"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "3.3V \u2013 5V"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "20 mA"
      },
      {
        "spec_key": "Interface",
        "spec_value": "Digital Comparator OUT"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 30
  },
  {
    "id": "prod-ir-tx",
    "sku": "ZE-DIO-IRTX",
    "name": "38 kHz Infrared Emitter Module",
    "slug": "ir-tx-ze-dio-irtx",
    "category_id": "cat-dio",
    "category_name": "Diodes",
    "category_slug": "diodes",
    "manufacturer": "Vishay / Z-Labs",
    "short_description": "3D-inspected 38 kHz Infrared Emitter Module (5V DC, Digital PWM).",
    "description": "Genuine 38 kHz Infrared Emitter Module from Vishay / Z-Labs. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 85,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "5V DC",
    "current_rating": "20 mA",
    "interface_type": "Digital PWM",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/arduino_infrared_emitter_module.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 38,
    "reorder_level": 15,
    "supplier_name": "Vishay / Z-Labs",
    "warehouse_bin": "Z-04",
    "compatibility_tags": [
      "5V",
      "Digital PWM"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "5V DC"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "20 mA"
      },
      {
        "spec_key": "Interface",
        "spec_value": "Digital PWM"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 31
  },
  {
    "id": "prod-soil",
    "sku": "ZE-SEN-SOIL",
    "name": "Soil Moisture Hygrometer Sensor Probe",
    "slug": "soil-ze-sen-soil",
    "category_id": "cat-sen",
    "category_name": "Sensors",
    "category_slug": "sensors",
    "manufacturer": "Z-Labs Sensors",
    "short_description": "3D-inspected Soil Moisture Hygrometer Sensor Probe (3.3V \u2013 5V, Analog + Digital).",
    "description": "Genuine Soil Moisture Hygrometer Sensor Probe from Z-Labs Sensors. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 140,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "3.3V \u2013 5V",
    "current_rating": "35 mA",
    "interface_type": "Analog + Digital",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/sensor_de_umidade_do_solo.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 45,
    "reorder_level": 15,
    "supplier_name": "Z-Labs Sensors",
    "warehouse_bin": "Z-05",
    "compatibility_tags": [
      "3.3V",
      "Analog + Digital"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "3.3V \u2013 5V"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "35 mA"
      },
      {
        "spec_key": "Interface",
        "spec_value": "Analog + Digital"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 32
  },
  {
    "id": "prod-ldr",
    "sku": "ZE-SEN-LDR",
    "name": "LDR Photoresistor Ambient Light Module",
    "slug": "ldr-ze-sen-ldr",
    "category_id": "cat-sen",
    "category_name": "Sensors",
    "category_slug": "sensors",
    "manufacturer": "Z-Labs Sensors",
    "short_description": "3D-inspected LDR Photoresistor Ambient Light Module (3.3V \u2013 5V, Analog + Digital).",
    "description": "Genuine LDR Photoresistor Ambient Light Module from Z-Labs Sensors. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 90,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "3.3V \u2013 5V",
    "current_rating": "15 mA",
    "interface_type": "Analog + Digital",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/modulo_ldr.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 52,
    "reorder_level": 15,
    "supplier_name": "Z-Labs Sensors",
    "warehouse_bin": "Z-06",
    "compatibility_tags": [
      "3.3V",
      "Analog + Digital"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "3.3V \u2013 5V"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "15 mA"
      },
      {
        "spec_key": "Interface",
        "spec_value": "Analog + Digital"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 33
  },
  {
    "id": "prod-rfid",
    "sku": "ZE-COM-RC522",
    "name": "MFRC522 13.56 MHz RFID / NFC Reader",
    "slug": "rfid-ze-com-rc522",
    "category_id": "cat-com",
    "category_name": "Communication Modules",
    "category_slug": "communication-modules",
    "manufacturer": "NXP Semiconductors",
    "short_description": "3D-inspected MFRC522 13.56 MHz RFID / NFC Reader (3.3V DC, SPI (10 Mbps)).",
    "description": "Genuine MFRC522 13.56 MHz RFID / NFC Reader from NXP Semiconductors. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 260,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "3.3V DC",
    "current_rating": "26 mA",
    "interface_type": "SPI (10 Mbps)",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/rfid-rc522_arduino_uno_compatible.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 59,
    "reorder_level": 15,
    "supplier_name": "NXP Semiconductors",
    "warehouse_bin": "Z-07",
    "compatibility_tags": [
      "3.3V",
      "SPI (10 Mbps)"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "3.3V DC"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "26 mA"
      },
      {
        "spec_key": "Interface",
        "spec_value": "SPI (10 Mbps)"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 34
  },
  {
    "id": "prod-hc05",
    "sku": "ZE-COM-HC05",
    "name": "HC-05 Bluetooth SPP Serial Transceiver",
    "slug": "hc05-ze-com-hc05",
    "category_id": "cat-com",
    "category_name": "Communication Modules",
    "category_slug": "communication-modules",
    "manufacturer": "Z-Labs Wireless",
    "short_description": "3D-inspected HC-05 Bluetooth SPP Serial Transceiver (3.6V \u2013 6V, UART Serial).",
    "description": "Genuine HC-05 Bluetooth SPP Serial Transceiver from Z-Labs Wireless. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 390,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "3.6V \u2013 6V",
    "current_rating": "30 mA",
    "interface_type": "UART Serial",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/hc-05_bluetooth_module.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 66,
    "reorder_level": 15,
    "supplier_name": "Z-Labs Wireless",
    "warehouse_bin": "Z-08",
    "compatibility_tags": [
      "3.6V",
      "UART Serial"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "3.6V \u2013 6V"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "30 mA"
      },
      {
        "spec_key": "Interface",
        "spec_value": "UART Serial"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 35
  },
  {
    "id": "prod-nrf24-pa",
    "sku": "ZE-COM-NRF24PA",
    "name": "nRF24L01+ 2.4 GHz Long-Range RF Module",
    "slug": "nrf24-pa-ze-com-nrf24pa",
    "category_id": "cat-com",
    "category_name": "Communication Modules",
    "category_slug": "communication-modules",
    "manufacturer": "Nordic Semiconductor",
    "short_description": "3D-inspected nRF24L01+ 2.4 GHz Long-Range RF Module (3.3V DC, SPI).",
    "description": "Genuine nRF24L01+ 2.4 GHz Long-Range RF Module from Nordic Semiconductor. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 340,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "3.3V DC",
    "current_rating": "115 mA TX",
    "interface_type": "SPI",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/modulo_rf_nrf24l01.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 73,
    "reorder_level": 15,
    "supplier_name": "Nordic Semiconductor",
    "warehouse_bin": "Z-01",
    "compatibility_tags": [
      "3.3V",
      "SPI"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "3.3V DC"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "115 mA TX"
      },
      {
        "spec_key": "Interface",
        "spec_value": "SPI"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 36
  },
  {
    "id": "prod-nrf24",
    "sku": "ZE-COM-NRF24",
    "name": "nRF24L01 2.4 GHz Wireless Transceiver",
    "slug": "nrf24-ze-com-nrf24",
    "category_id": "cat-com",
    "category_name": "Communication Modules",
    "category_slug": "communication-modules",
    "manufacturer": "Nordic Semiconductor",
    "short_description": "3D-inspected nRF24L01 2.4 GHz Wireless Transceiver (1.9V \u2013 3.6V, SPI).",
    "description": "Genuine nRF24L01 2.4 GHz Wireless Transceiver from Nordic Semiconductor. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 190,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "1.9V \u2013 3.6V",
    "current_rating": "13.5 mA",
    "interface_type": "SPI",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/nrf_24l01_module.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 80,
    "reorder_level": 15,
    "supplier_name": "Nordic Semiconductor",
    "warehouse_bin": "Z-02",
    "compatibility_tags": [
      "1.9V",
      "SPI"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "1.9V \u2013 3.6V"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "13.5 mA"
      },
      {
        "spec_key": "Interface",
        "spec_value": "SPI"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 37
  },
  {
    "id": "prod-rf433-tx",
    "sku": "ZE-COM-433TX",
    "name": "433 MHz ASK RF Transmitter Module",
    "slug": "rf433-tx-ze-com-433tx",
    "category_id": "cat-com",
    "category_name": "Communication Modules",
    "category_slug": "communication-modules",
    "manufacturer": "Z-Labs RF",
    "short_description": "3D-inspected 433 MHz ASK RF Transmitter Module (3.5V \u2013 12V, DATA Digital).",
    "description": "Genuine 433 MHz ASK RF Transmitter Module from Z-Labs RF. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 110,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "3.5V \u2013 12V",
    "current_rating": "25 mA",
    "interface_type": "DATA Digital",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/transmissor_rf_433mhz.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 87,
    "reorder_level": 15,
    "supplier_name": "Z-Labs RF",
    "warehouse_bin": "Z-03",
    "compatibility_tags": [
      "3.5V",
      "DATA Digital"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "3.5V \u2013 12V"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "25 mA"
      },
      {
        "spec_key": "Interface",
        "spec_value": "DATA Digital"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 38
  },
  {
    "id": "prod-rf433-rx",
    "sku": "ZE-COM-433RX",
    "name": "433 MHz Superheterodyne RF Receiver",
    "slug": "rf433-rx-ze-com-433rx",
    "category_id": "cat-com",
    "category_name": "Communication Modules",
    "category_slug": "communication-modules",
    "manufacturer": "Z-Labs RF",
    "short_description": "3D-inspected 433 MHz Superheterodyne RF Receiver (5V DC, DATA Digital).",
    "description": "Genuine 433 MHz Superheterodyne RF Receiver from Z-Labs RF. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 130,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "5V DC",
    "current_rating": "4 mA",
    "interface_type": "DATA Digital",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/receptor_rf_433mhz.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 94,
    "reorder_level": 15,
    "supplier_name": "Z-Labs RF",
    "warehouse_bin": "Z-04",
    "compatibility_tags": [
      "5V",
      "DATA Digital"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "5V DC"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "4 mA"
      },
      {
        "spec_key": "Interface",
        "spec_value": "DATA Digital"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 39
  },
  {
    "id": "prod-lcd1602",
    "sku": "ZE-DEV-LCD1602",
    "name": "16\u00d72 Character Alphanumeric LCD Display",
    "slug": "lcd1602-ze-dev-lcd1602",
    "category_id": "cat-dev",
    "category_name": "Development Boards",
    "category_slug": "development-boards",
    "manufacturer": "Hitachi / Z-Labs",
    "short_description": "3D-inspected 16\u00d72 Character Alphanumeric LCD Display (5V DC, Parallel 4/8-Bit).",
    "description": "Genuine 16\u00d72 Character Alphanumeric LCD Display from Hitachi / Z-Labs. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 210,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "5V DC",
    "current_rating": "2 mA (120 mA BL)",
    "interface_type": "Parallel 4/8-Bit",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/162__lcd_display.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 101,
    "reorder_level": 15,
    "supplier_name": "Hitachi / Z-Labs",
    "warehouse_bin": "Z-05",
    "compatibility_tags": [
      "5V",
      "Parallel 4/8-Bit"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "5V DC"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "2 mA (120 mA BL)"
      },
      {
        "spec_key": "Interface",
        "spec_value": "Parallel 4/8-Bit"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 40
  },
  {
    "id": "prod-oled128",
    "sku": "ZE-DEV-OLED128",
    "name": "0.96\" 128\u00d764 I2C OLED Display (SSD1306)",
    "slug": "oled128-ze-dev-oled128",
    "category_id": "cat-dev",
    "category_name": "Development Boards",
    "category_slug": "development-boards",
    "manufacturer": "Solomon Systech",
    "short_description": "3D-inspected 0.96\" 128\u00d764 I2C OLED Display (SSD1306) (3.3V \u2013 5V, I2C).",
    "description": "Genuine 0.96\" 128\u00d764 I2C OLED Display (SSD1306) from Solomon Systech. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 295,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "3.3V \u2013 5V",
    "current_rating": "20 mA",
    "interface_type": "I2C",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/display_oled_128x64.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 108,
    "reorder_level": 15,
    "supplier_name": "Solomon Systech",
    "warehouse_bin": "Z-06",
    "compatibility_tags": [
      "3.3V",
      "I2C"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "3.3V \u2013 5V"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "20 mA"
      },
      {
        "spec_key": "Interface",
        "spec_value": "I2C"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 41
  },
  {
    "id": "prod-7seg4",
    "sku": "ZE-DEV-7SEG4",
    "name": "TM1637 4-Digit 7-Segment LED Display",
    "slug": "7seg4-ze-dev-7seg4",
    "category_id": "cat-dev",
    "category_name": "Development Boards",
    "category_slug": "development-boards",
    "manufacturer": "Titan Micro",
    "short_description": "3D-inspected TM1637 4-Digit 7-Segment LED Display (3.3V \u2013 5V, 2-Wire DIO/CLK).",
    "description": "Genuine TM1637 4-Digit 7-Segment LED Display from Titan Micro. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 160,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "3.3V \u2013 5V",
    "current_rating": "80 mA",
    "interface_type": "2-Wire DIO/CLK",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/modulo_display_7_segmentos_4_digitos.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 115,
    "reorder_level": 15,
    "supplier_name": "Titan Micro",
    "warehouse_bin": "Z-07",
    "compatibility_tags": [
      "3.3V",
      "2-Wire DIO/CLK"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "3.3V \u2013 5V"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "80 mA"
      },
      {
        "spec_key": "Interface",
        "spec_value": "2-Wire DIO/CLK"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 42
  },
  {
    "id": "prod-7seg1",
    "sku": "ZE-DEV-7SEG1",
    "name": "Single-Digit Common-Anode 7-Segment LED",
    "slug": "7seg1-ze-dev-7seg1",
    "category_id": "cat-dio",
    "category_name": "Diodes",
    "category_slug": "diodes",
    "manufacturer": "Kingbright",
    "short_description": "3D-inspected Single-Digit Common-Anode 7-Segment LED (2.1V Vf, 10-Pin DIP).",
    "description": "Genuine Single-Digit Common-Anode 7-Segment LED from Kingbright. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 45,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "2.1V Vf",
    "current_rating": "20 mA / seg",
    "interface_type": "10-Pin DIP",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/display_7_segmentos_anodo_comum.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 122,
    "reorder_level": 15,
    "supplier_name": "Kingbright",
    "warehouse_bin": "Z-08",
    "compatibility_tags": [
      "2.1V",
      "10-Pin DIP"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "2.1V Vf"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "20 mA / seg"
      },
      {
        "spec_key": "Interface",
        "spec_value": "10-Pin DIP"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 43
  },
  {
    "id": "prod-sg90",
    "sku": "ZE-TRN-SG90",
    "name": "SG90 9g Micro Servo Actuator (180\u00b0)",
    "slug": "sg90-ze-trn-sg90",
    "category_id": "cat-kit",
    "category_name": "Electronic Kits",
    "category_slug": "electronic-kits",
    "manufacturer": "TowerPro",
    "short_description": "3D-inspected SG90 9g Micro Servo Actuator (180\u00b0) (4.8V \u2013 6V, 50 Hz PWM).",
    "description": "Genuine SG90 9g Micro Servo Actuator (180\u00b0) from TowerPro. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 175,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "4.8V \u2013 6V",
    "current_rating": "250 mA stall",
    "interface_type": "50 Hz PWM",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/servomotor_sg90.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 129,
    "reorder_level": 15,
    "supplier_name": "TowerPro",
    "warehouse_bin": "Z-01",
    "compatibility_tags": [
      "4.8V",
      "50 Hz PWM"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "4.8V \u2013 6V"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "250 mA stall"
      },
      {
        "spec_key": "Interface",
        "spec_value": "50 Hz PWM"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 44
  },
  {
    "id": "prod-relay5v",
    "sku": "ZE-PWR-RLY5V10A",
    "name": "1-Channel 5V 10A Opto-Isolated Relay",
    "slug": "relay5v-ze-pwr-rly5v10a",
    "category_id": "cat-pwr",
    "category_name": "Power Supplies",
    "category_slug": "power-supplies",
    "manufacturer": "Songle / Z-Labs",
    "short_description": "3D-inspected 1-Channel 5V 10A Opto-Isolated Relay (5V DC, Digital IN + Screw Term).",
    "description": "Genuine 1-Channel 5V 10A Opto-Isolated Relay from Songle / Z-Labs. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 145,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "5V DC",
    "current_rating": "70 mA coil",
    "interface_type": "Digital IN + Screw Term",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/relay_1_channel_to_5v_10a_arduino_compatible.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 136,
    "reorder_level": 15,
    "supplier_name": "Songle / Z-Labs",
    "warehouse_bin": "Z-02",
    "compatibility_tags": [
      "5V",
      "Digital IN + Screw Term"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "5V DC"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "70 mA coil"
      },
      {
        "spec_key": "Interface",
        "spec_value": "Digital IN + Screw Term"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 45
  },
  {
    "id": "prod-buzzer",
    "sku": "ZE-CAP-BUZ5V",
    "name": "5V Passive Piezo Acoustic Buzzer",
    "slug": "buzzer-ze-cap-buz5v",
    "category_id": "cat-cap",
    "category_name": "Capacitors",
    "category_slug": "capacitors",
    "manufacturer": "Z-Labs Acoustic",
    "short_description": "3D-inspected 5V Passive Piezo Acoustic Buzzer (3V \u2013 5V, PWM Audio).",
    "description": "Genuine 5V Passive Piezo Acoustic Buzzer from Z-Labs Acoustic. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 55,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "3V \u2013 5V",
    "current_rating": "30 mA",
    "interface_type": "PWM Audio",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/buzzer_passivo.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 143,
    "reorder_level": 15,
    "supplier_name": "Z-Labs Acoustic",
    "warehouse_bin": "Z-03",
    "compatibility_tags": [
      "3V",
      "PWM Audio"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "3V \u2013 5V"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "30 mA"
      },
      {
        "spec_key": "Interface",
        "spec_value": "PWM Audio"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 46
  },
  {
    "id": "prod-pot10k",
    "sku": "ZE-RES-POT10K",
    "name": "10 k\u03a9 Linear Rotary Potentiometer",
    "slug": "pot10k-ze-res-pot10k",
    "category_id": "cat-res",
    "category_name": "Resistors",
    "category_slug": "resistors",
    "manufacturer": "Bourns / Z-Labs",
    "short_description": "3D-inspected 10 k\u03a9 Linear Rotary Potentiometer (50V max, 3-Pin Analog Divider).",
    "description": "Genuine 10 k\u03a9 Linear Rotary Potentiometer from Bourns / Z-Labs. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 65,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "50V max",
    "current_rating": "0.25W",
    "interface_type": "3-Pin Analog Divider",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/potenciometro_linear_10k.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 30,
    "reorder_level": 15,
    "supplier_name": "Bourns / Z-Labs",
    "warehouse_bin": "Z-04",
    "compatibility_tags": [
      "50V",
      "3-Pin Analog Divider"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "50V max"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "0.25W"
      },
      {
        "spec_key": "Interface",
        "spec_value": "3-Pin Analog Divider"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 47
  },
  {
    "id": "prod-res680",
    "sku": "ZE-RES-680R",
    "name": "680 \u03a9 Precision Carbon/Metal Film Resistor",
    "slug": "res680-ze-res-680r",
    "category_id": "cat-res",
    "category_name": "Resistors",
    "category_slug": "resistors",
    "manufacturer": "Vishay",
    "short_description": "3D-inspected 680 \u03a9 Precision Carbon/Metal Film Resistor (250V max, Axial Through-Hole).",
    "description": "Genuine 680 \u03a9 Precision Carbon/Metal Film Resistor from Vishay. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 25,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "250V max",
    "current_rating": "0.25W",
    "interface_type": "Axial Through-Hole",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/resistor_680ohms.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 37,
    "reorder_level": 15,
    "supplier_name": "Vishay",
    "warehouse_bin": "Z-05",
    "compatibility_tags": [
      "250V",
      "Axial Through-Hole"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "250V max"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "0.25W"
      },
      {
        "spec_key": "Interface",
        "spec_value": "Axial Through-Hole"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 48
  },
  {
    "id": "prod-button",
    "sku": "ZE-TRN-TACT2P",
    "name": "2-Pin Tactile Momentary Push Switch",
    "slug": "button-ze-trn-tact2p",
    "category_id": "cat-trn",
    "category_name": "Transistors",
    "category_slug": "transistors",
    "manufacturer": "Omron",
    "short_description": "3D-inspected 2-Pin Tactile Momentary Push Switch (12V DC, SPST Momentary).",
    "description": "Genuine 2-Pin Tactile Momentary Push Switch from Omron. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 30,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "12V DC",
    "current_rating": "50 mA",
    "interface_type": "SPST Momentary",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/two-pin_tactile_push_button.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 44,
    "reorder_level": 15,
    "supplier_name": "Omron",
    "warehouse_bin": "Z-06",
    "compatibility_tags": [
      "12V",
      "SPST Momentary"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "12V DC"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "50 mA"
      },
      {
        "spec_key": "Interface",
        "spec_value": "SPST Momentary"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 49
  },
  {
    "id": "prod-18650",
    "sku": "ZE-PWR-18650",
    "name": "18650 3.7V 2600mAh Li-Ion Power Cell",
    "slug": "18650-ze-pwr-18650",
    "category_id": "cat-pwr",
    "category_name": "Power Supplies",
    "category_slug": "power-supplies",
    "manufacturer": "Samsung SDI",
    "short_description": "3D-inspected 18650 3.7V 2600mAh Li-Ion Power Cell (3.7V Nominal (4.2V Max), Cylindrical Cell).",
    "description": "Genuine 18650 3.7V 2600mAh Li-Ion Power Cell from Samsung SDI. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 420,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "3.7V Nominal (4.2V Max)",
    "current_rating": "5.2A Continuous",
    "interface_type": "Cylindrical Cell",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/li-ion_18650_midpoly.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 51,
    "reorder_level": 15,
    "supplier_name": "Samsung SDI",
    "warehouse_bin": "Z-07",
    "compatibility_tags": [
      "3.7V",
      "Cylindrical Cell"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "3.7V Nominal (4.2V Max)"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "5.2A Continuous"
      },
      {
        "spec_key": "Interface",
        "spec_value": "Cylindrical Cell"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 50
  },
  {
    "id": "prod-chassis2wd",
    "sku": "ZE-CST-2WDKIT",
    "name": "2WD Robotic Chassis & Motor Assembly Kit",
    "slug": "chassis2wd-ze-cst-2wdkit",
    "category_id": "cat-cst",
    "category_name": "Custom Project Products",
    "category_slug": "custom-project-products",
    "manufacturer": "Z-Labs Robotics",
    "short_description": "3D-inspected 2WD Robotic Chassis & Motor Assembly Kit (6V \u2013 12V DC, Dual DC Geared Motors).",
    "description": "Genuine 2WD Robotic Chassis & Motor Assembly Kit from Z-Labs Robotics. Includes full interactive 3D model inspection, verified electrical ratings, and GST tax invoice.",
    "price_inr": 890,
    "discount_percent": 0,
    "gst_rate": 18,
    "operating_voltage": "6V \u2013 12V DC",
    "current_rating": "1.2A",
    "interface_type": "Dual DC Geared Motors",
    "package_type": "3D Verified Hardware",
    "datasheet_url": "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf",
    "model_3d_type": "dev_board",
    "model_3d_url": "/models/kit_chassi_2wd.glb",
    "image_url": "/images/components/esp32.jpg",
    "gallery_urls": [
      "/images/components/esp32.jpg"
    ],
    "is_featured": false,
    "is_bestseller": false,
    "is_archived": false,
    "stock_available": 58,
    "reorder_level": 15,
    "supplier_name": "Z-Labs Robotics",
    "warehouse_bin": "Z-08",
    "compatibility_tags": [
      "6V",
      "Dual DC Geared Motors"
    ],
    "related_product_ids": [],
    "specifications": [
      {
        "spec_key": "Operating Voltage",
        "spec_value": "6V \u2013 12V DC"
      },
      {
        "spec_key": "Current Rating",
        "spec_value": "1.2A"
      },
      {
        "spec_key": "Interface",
        "spec_value": "Dual DC Geared Motors"
      }
    ],
    "rating_avg": 4.9,
    "review_count": 51
  }
];

export const SEED_PROJECTS: EngineeringProject[] = [
  {
    id: 'prj-lora-grid',
    title: 'Sub-GHz Autonomous Weather & Soil Telemetry Mesh',
    slug: 'sub-ghz-autonomous-weather-mesh',
    category: 'RF & Environmental Telemetry',
    summary: 'Solar-harvested LoRa SX1262 sensor nodes reporting barometric, soil moisture, and IMU tilt data over 12 km.',
    architecture_notes: 'ESP32-S3 ultra-deep-sleep host waking every 300s to sample I2C environmental sensors and transmit 32-byte AES-128 frames over 866.5 MHz LoRa.',
    difficulty: 'Intermediate',
    estimated_cost_inr: 6400,
    image_url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
    bom_product_ids: ['prod-esp32', 'prod-nrf24', 'prod-relay5v'],
    is_featured: true,
  },
  {
    id: 'prj-foc-drive',
    title: 'STM32H7 Field-Oriented BLDC Servo Controller',
    slug: 'stm32h7-foc-bldc-servo-controller',
    category: 'Power Electronics & Robotics',
    summary: '480 MHz Cortex-M7 closed-loop FOC motor stage capable of 40 kHz current loop execution over CAN-FD.',
    architecture_notes: 'Uses STM32H743 dual-ADC simultaneous current sampling with IRLB3034 three-phase inverter and ICM-42688-P velocity feedback.',
    difficulty: 'Laboratory',
    estimated_cost_inr: 9200,
    image_url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
    bom_product_ids: ['prod-uno', 'prod-sg90', 'prod-mpu6050'],
    is_featured: true,
  },
  {
    id: 'prj-edge-vision',
    title: 'Raspberry Pi 5 NVMe Edge Defect Inspection Rig',
    slug: 'rpi5-nvme-edge-inspection-rig',
    category: 'Industrial Vision & AI',
    summary: 'High-speed PCB solder joint optical inspection station running quantized vision models locally at 45 FPS.',
    architecture_notes: 'Raspberry Pi 5 + PCIe Gen3 NVMe HAT+ storing inspection frames and streaming telemetry to Z-Intelligence.',
    difficulty: 'Industrial',
    estimated_cost_inr: 11800,
    image_url: 'https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&w=1000&q=80',
    bom_product_ids: ['prod-rpi3', 'prod-relay5v'],
    is_featured: true,
  },
];

export const SEED_CORE_TEAM: CoreTeamMember[] = [
  {
    id: 'tm-arjun',
    member_code: 'ZC-01',
    full_name: 'Arjun Menon',
    email: 'arjun.menon@z-electronics.in',
    role_title: 'Lead Embedded Architect',
    skills: ['STM32', 'ARM Cortex-M7', 'CAN-FD', 'RTOS', 'PCB Layout'],
    expertise_summary: '8 years designing deterministic motor controllers and 6-layer mixed-signal industrial PCBs.',
    avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    join_date: '2024-03-14',
    availability_status: 'available',
    max_concurrent_assignments: 4,
    assigned_orders_count: 42,
    completed_orders_count: 40,
    pending_assignments_count: 2,
    audits_completed_count: 39,
    achievements: ['Zero-Defect Q3 Award', 'STM32H7 Reference Design Lead'],
    performance: {
      quality_score: 96,
      timeliness_score: 94,
      audit_score: 95,
      admin_review_score: 94,
      weighted_total: 94.9,
    },
    admin_feedback: [
      { id: 'fb-1', author_name: 'Sujith', rating: 5, comment: 'Consistently thorough AOI and oscilloscope sign-off documentation.', created_at: '2026-11-18T10:00:00Z' },
    ],
    is_active: true,
  },
  {
    id: 'tm-kavya',
    member_code: 'ZC-02',
    full_name: 'Kavya Nair',
    email: 'kavya.nair@z-electronics.in',
    role_title: 'RF & Wireless Systems Engineer',
    skills: ['LoRa SX1262', 'ESP32-S3', 'Antenna Tuning', 'VNA', 'BLE Mesh'],
    expertise_summary: 'Specializes in sub-GHz link budgets, impedance matching, and low-power wireless sensor networks.',
    avatar_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    join_date: '2024-06-01',
    availability_status: 'available',
    max_concurrent_assignments: 4,
    assigned_orders_count: 35,
    completed_orders_count: 34,
    pending_assignments_count: 1,
    audits_completed_count: 34,
    achievements: ['15 km LoRa Field Benchmark', 'RF Compliance Champion'],
    performance: {
      quality_score: 95,
      timeliness_score: 97,
      audit_score: 93,
      admin_review_score: 95,
      weighted_total: 95.1,
    },
    admin_feedback: [
      { id: 'fb-2', author_name: 'Sujith', rating: 5, comment: 'Exceptional VNA return-loss reports on all shipped RF modules.', created_at: '2026-11-20T14:30:00Z' },
    ],
    is_active: true,
  },
  {
    id: 'tm-rohan',
    member_code: 'ZC-03',
    full_name: 'Rohan Deshmukh',
    email: 'rohan.deshmukh@z-electronics.in',
    role_title: 'Power Electronics & Thermal Specialist',
    skills: ['Buck/Boost', 'MOSFET', 'Thermal Imaging', 'Battery BMS', 'High-Current'],
    expertise_summary: 'Designs low-ripple DC-DC stages, GaN power supplies, and thermal load validation rigs.',
    avatar_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    join_date: '2024-08-19',
    availability_status: 'busy',
    max_concurrent_assignments: 4,
    assigned_orders_count: 29,
    completed_orders_count: 26,
    pending_assignments_count: 3,
    audits_completed_count: 26,
    achievements: ['Thermal Burn-In Protocol Author'],
    performance: {
      quality_score: 91,
      timeliness_score: 88,
      audit_score: 92,
      admin_review_score: 90,
      weighted_total: 90.25,
    },
    admin_feedback: [
      { id: 'fb-3', author_name: 'Sujith', rating: 4, comment: 'Strong ripple diagnostics; keep an eye on 48h turnaround SLA.', created_at: '2026-11-15T09:15:00Z' },
    ],
    is_active: true,
  },
  {
    id: 'tm-meera',
    member_code: 'ZC-04',
    full_name: 'Meera Krishnan',
    email: 'meera.krishnan@z-electronics.in',
    role_title: 'FPGA & High-Speed Digital Engineer',
    skills: ['Lattice iCE40', 'Verilog', 'Raspberry Pi 5', 'PCIe', 'Logic Analyzer'],
    expertise_summary: 'Handles FPGA bitstream verification, high-speed differential pairs, and automated test benches.',
    avatar_url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
    join_date: '2025-01-10',
    availability_status: 'available',
    max_concurrent_assignments: 4,
    assigned_orders_count: 22,
    completed_orders_count: 21,
    pending_assignments_count: 1,
    audits_completed_count: 21,
    achievements: ['Open-Source FPGA Lab Kit Creator'],
    performance: {
      quality_score: 94,
      timeliness_score: 93,
      audit_score: 96,
      admin_review_score: 92,
      weighted_total: 93.75,
    },
    admin_feedback: [],
    is_active: true,
  },
  {
    id: 'tm-vikram',
    member_code: 'ZC-05',
    full_name: 'Vikram Iyer',
    email: 'vikram.iyer@z-electronics.in',
    role_title: 'MEMS Sensor & Calibration Engineer',
    skills: ['IMU Calibration', 'I2C', 'SPI', 'Arduino', 'Soldering QA'],
    expertise_summary: 'Calibrates 6-axis MEMS sensors, environmental probes, and university laboratory training kits.',
    avatar_url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
    join_date: '2025-04-02',
    availability_status: 'available',
    max_concurrent_assignments: 5,
    assigned_orders_count: 31,
    completed_orders_count: 30,
    pending_assignments_count: 1,
    audits_completed_count: 30,
    achievements: ['100% Audit Pass Streak (20 Orders)'],
    performance: {
      quality_score: 93,
      timeliness_score: 96,
      audit_score: 94,
      admin_review_score: 93,
      weighted_total: 93.95,
    },
    admin_feedback: [],
    is_active: true,
  },
  {
    id: 'tm-ananya',
    member_code: 'ZC-06',
    full_name: 'Ananya Rao',
    email: 'ananya.rao@z-electronics.in',
    role_title: 'SMT Assembly & Quality Audit Lead',
    skills: ['AOI Inspection', 'IPC-A-610', 'SMD Rework', 'Kitting', 'BOM Verification'],
    expertise_summary: 'Leads precision fine-pitch SMD assembly, IPC-A-610 Class 2/3 inspection, and ESD packaging.',
    avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    join_date: '2024-11-05',
    availability_status: 'available',
    max_concurrent_assignments: 5,
    assigned_orders_count: 48,
    completed_orders_count: 47,
    pending_assignments_count: 1,
    audits_completed_count: 47,
    achievements: ['IPC-A-610 Certified Specialist', 'Highest Audit Accuracy'],
    performance: {
      quality_score: 97,
      timeliness_score: 95,
      audit_score: 98,
      admin_review_score: 96,
      weighted_total: 96.5,
    },
    admin_feedback: [
      { id: 'fb-4', author_name: 'Sujith', rating: 5, comment: 'Benchmark quality standards across custom PCBA runs.', created_at: '2026-11-24T16:10:00Z' },
    ],
    is_active: true,
  },
];

export const SEED_ORDERS: Order[] = [
  {
    id: 'ord-1001',
    order_number: 'ZE-2026-1001',
    customer_name: 'Dr. Siddharth Verma (IIT Madras Robotics Lab)',
    customer_email: 's.verma@iitm-robotics.example.in',
    status: 'paid',
    subtotal_inr: 11260,
    gst_amount_inr: 2026.8,
    shipping_inr: 0,
    total_inr: 13286.8,
    shipping_address: {
      line1: 'Robotics & Autonomous Systems Lab, IIT Madras',
      city: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600036',
      phone: '+91 98400 11223',
    },
    billing_gstin: '33AAACI1234K1Z2',
    invoice_number: 'INV-ZE-2026-1001',
    payment_status: 'captured',
    razorpay_order_id: 'order_P9xK2L8mQ1',
    razorpay_payment_id: 'pay_P9xLA88cZ4',
    items: [
      {
        id: 'oi-1',
        product_id: 'prod-uno',
        sku: 'ZE-ARD-UNO',
        product_name: 'STM32H743VIT6 High-Performance Cortex-M7 Carrier',
        quantity: 4,
        unit_price_inr: 2254,
        gst_rate: 18,
        line_total_inr: 9016,
      },
      {
        id: 'oi-2',
        product_id: 'prod-mpu6050',
        sku: 'ZE-SEN-MPU6050',
        product_name: 'ICM-42688-P Ultra-Low-Noise 6-Axis Precision IMU',
        quantity: 2,
        unit_price_inr: 890,
        gst_rate: 18,
        line_total_inr: 1780,
      },
    ],
    created_at: '2026-11-28T11:20:00Z',
    updated_at: '2026-11-28T11:21:00Z',
  },
  {
    id: 'ord-1002',
    order_number: 'ZE-2026-1002',
    customer_name: 'Pranav Kulkarni (AeroGrid Systems)',
    customer_email: 'pranav@aerogrid.example.in',
    status: 'audit_submitted',
    subtotal_inr: 5940,
    gst_amount_inr: 1069.2,
    shipping_inr: 120,
    total_inr: 7129.2,
    shipping_address: {
      line1: 'Unit 14, Hinjewadi Phase 2 Tech Park',
      city: 'Pune',
      state: 'Maharashtra',
      pincode: '411057',
      phone: '+91 97650 33445',
    },
    billing_gstin: '27AABCA9988L1Z9',
    invoice_number: 'INV-ZE-2026-1002',
    payment_status: 'captured',
    razorpay_order_id: 'order_P8mN1R5tW3',
    razorpay_payment_id: 'pay_P8mNR77bX1',
    assigned_member_id: 'tm-kavya',
    assigned_member_name: 'Kavya Nair',
    items: [
      {
        id: 'oi-3',
        product_id: 'prod-nrf24',
        sku: 'ZE-COM-NRF24',
        product_name: 'SX1262 Sub-GHz LoRa Long-Range Transceiver (865–868 MHz)',
        quantity: 4,
        unit_price_inr: 1215,
        gst_rate: 18,
        line_total_inr: 4860,
      },
      {
        id: 'oi-4',
        product_id: 'prod-esp32',
        sku: 'ZE-ESP-WROOM32',
        product_name: 'ESP32-S3-DevKit Lab Edition (16MB Flash / 8MB PSRAM)',
        quantity: 1,
        unit_price_inr: 1121,
        gst_rate: 18,
        line_total_inr: 1121,
      },
    ],
    created_at: '2026-11-26T09:10:00Z',
    updated_at: '2026-11-28T16:45:00Z',
  },
];

export const SEED_ASSIGNMENTS: Assignment[] = [
  {
    id: 'asg-201',
    order_id: 'ord-1002',
    order_number: 'ZE-2026-1002',
    team_member_id: 'tm-kavya',
    team_member_name: 'Kavya Nair',
    status: 'ready_for_audit',
    technical_notes: 'Verify 866.5 MHz SMA return loss < -15 dB and flash factory LoRa ping test firmware on ESP32-S3.',
    due_at: '2026-11-29T18:00:00Z',
    created_at: '2026-11-26T10:00:00Z',
    updated_at: '2026-11-28T16:45:00Z',
  },
];

export const SEED_AUDITS: AuditRecord[] = [
  {
    id: 'aud-301',
    audit_code: 'AUD-2026-0301',
    assignment_id: 'asg-201',
    order_id: 'ord-1002',
    order_number: 'ZE-2026-1002',
    team_member_id: 'tm-kavya',
    team_member_name: 'Kavya Nair',
    checklist: [
      { item: 'ESD-safe packaging & moisture barrier bag sealed', passed: true },
      { item: 'VNA S11 return loss verified at 866.5 MHz (< -16.4 dB)', passed: true },
      { item: 'SPI bus & DIO1 interrupt verified with logic analyzer', passed: true },
      { item: 'Batch serial numbers & calibration certificate attached', passed: true },
    ],
    findings: 'All 4 SX1262 modules passed +22 dBm TX power sweep with -16.4 dB to -18.1 dB antenna port match. ESP32-S3 PSRAM test passed 100%.',
    evidence_urls: ['https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'],
    status: 'pending_review',
    created_at: '2026-11-28T16:45:00Z',
  },
];

export const SEED_CONVERSATIONS: TeamConversation[] = [
  {
    id: 'conv-general',
    channel_type: 'group',
    title: '#core-engineering-floor',
    participant_ids: ['sujith', 'tm-arjun', 'tm-kavya', 'tm-rohan', 'tm-meera', 'tm-vikram', 'tm-ananya'],
    unread_count: 1,
    updated_at: '2026-11-28T17:10:00Z',
  },
  {
    id: 'conv-ord-1002',
    channel_type: 'order_thread',
    title: 'Order ZE-2026-1002 — AeroGrid RF',
    order_number: 'ZE-2026-1002',
    participant_ids: ['sujith', 'tm-kavya', 'tm-ananya'],
    unread_count: 0,
    updated_at: '2026-11-28T16:46:00Z',
  },
  {
    id: 'conv-dm-arjun',
    channel_type: 'direct',
    title: 'Sujith ↔ Arjun Menon',
    participant_ids: ['sujith', 'tm-arjun'],
    unread_count: 0,
    updated_at: '2026-11-28T12:00:00Z',
  },
];

export const SEED_MESSAGES: TeamMessage[] = [
  {
    id: 'msg-1',
    conversation_id: 'conv-general',
    sender_id: 'tm-ananya',
    sender_name: 'Ananya Rao',
    sender_role: 'SMT Assembly & Quality Audit Lead',
    body: 'AOI bench #2 is calibrated for 0402/0603 fine-pitch runs. Ready for today’s STM32H7 carrier batch.',
    read_by: ['sujith', 'tm-arjun', 'tm-kavya'],
    created_at: '2026-11-28T09:30:00Z',
  },
  {
    id: 'msg-2',
    conversation_id: 'conv-general',
    sender_id: 'tm-rohan',
    sender_name: 'Rohan Deshmukh',
    sender_role: 'Power Electronics & Thermal Specialist',
    body: 'Heads up: Isolated 24V-to-5V Buck stock is down to 8 units. Flagged in inventory intelligence.',
    read_by: ['sujith', 'tm-ananya'],
    created_at: '2026-11-28T17:10:00Z',
  },
  {
    id: 'msg-3',
    conversation_id: 'conv-ord-1002',
    sender_id: 'tm-kavya',
    sender_name: 'Kavya Nair',
    sender_role: 'RF & Wireless Systems Engineer',
    body: 'Submitted Audit AUD-2026-0301 for ZE-2026-1002 with VNA S11 sweeps attached. Ready for Sujith’s approval.',
    attachment_name: 'SX1262_VNA_Sweep_1002.pdf',
    read_by: ['tm-kavya'],
    created_at: '2026-11-28T16:46:00Z',
  },
];

export const SEED_PROJECT_REQUESTS: ProjectRequest[] = [
  {
    id: 'req-401',
    request_code: 'PRJ-REQ-401',
    contact_name: 'Dr. Madhavan Nair',
    contact_email: 'madhavan@cusat-marine.example.in',
    organization: 'CUSAT Marine Robotics',
    category: 'Custom PCB & Underwater Telemetry',
    title: '4-Channel Hydrophone Pre-Amp & STM32H7 Acquisition Board',
    requirements: 'Low-noise 24-bit ADC front-end with isolated RS-485 telemetry over 100m tether, 12V DC input, conformal coated.',
    budget_inr: 75000,
    reference_doc_name: 'Hydrophone_AFE_Spec_v2.pdf',
    status: 'under_review',
    created_at: '2026-11-25T14:20:00Z',
  },
];

export const SEED_ACTIVITY_LOGS: ActivityLog[] = [
  {
    id: 'log-1',
    actor_name: 'Sujith (Super Admin)',
    action: 'ASSIGN_ORDER',
    entity_type: 'order',
    entity_id: 'ZE-2026-1002',
    previous_value: { status: 'paid', assigned_member: null },
    new_value: { status: 'assigned', assigned_member: 'Kavya Nair' },
    created_at: '2026-11-26T10:00:00Z',
  },
  {
    id: 'log-2',
    actor_name: 'Razorpay Webhook Verifier',
    action: 'VERIFY_PAYMENT_AND_DEDUCT_STOCK',
    entity_type: 'order',
    entity_id: 'ZE-2026-1001',
    previous_value: { status: 'pending_payment' },
    new_value: { status: 'paid', payment_id: 'pay_P9xLA88cZ4' },
    created_at: '2026-11-28T11:21:00Z',
  },
];

export const SEED_AI_RECOMMENDATIONS: AIRecommendation[] = [
  {
    id: 'ai-rec-1',
    recommendation_type: 'assignment',
    target_entity_id: 'ord-1001',
    summary: 'Recommend Arjun Menon (ZC-01) for Order ZE-2026-1001 (STM32H743 + ICM-42688-P IMU)',
    confidence_score: 0.96,
    payload: {
      order_id: 'ord-1001',
      order_number: 'ZE-2026-1001',
      recommended_member_id: 'tm-arjun',
      recommended_member_name: 'Arjun Menon',
      reasons: [
        'Skill match: STM32, ARM Cortex-M7, PCB Layout',
        'Availability: Available (2/4 active slots)',
        'Past quality score: 96/100 (weighted total 94.9)',
      ],
    },
    status: 'pending_approval',
    created_at: '2026-11-28T11:22:00Z',
  },
  {
    id: 'ai-rec-2',
    recommendation_type: 'inventory_reorder',
    target_entity_id: 'prod-relay5v',
    summary: 'Low stock alert: Isolated 24V-to-5V 5A Buck (8 units left, reorder level 18). Recommend +50 units.',
    confidence_score: 0.92,
    payload: {
      product_id: 'prod-relay5v',
      sku: 'ZE-PWR-RLY5V10A',
      current_stock: 8,
      reorder_level: 18,
      suggested_reorder_qty: 50,
    },
    status: 'pending_approval',
    created_at: '2026-11-28T17:15:00Z',
  },
];

export const SEED_STOCK_MOVEMENTS: StockMovement[] = [
  {
    id: 'sm-1',
    product_id: 'prod-uno',
    sku: 'ZE-ARD-UNO',
    product_name: 'STM32H743VIT6 High-Performance Cortex-M7 Carrier',
    movement_type: 'order_deduction',
    quantity_delta: -4,
    previous_quantity: 68,
    new_quantity: 64,
    reason: 'Verified payment order ZE-2026-1001',
    performed_by: 'System (Transactional)',
    created_at: '2026-11-28T11:21:00Z',
  },
  {
    id: 'sm-2',
    product_id: 'prod-mpu6050',
    sku: 'ZE-SEN-MPU6050',
    product_name: 'ICM-42688-P Ultra-Low-Noise 6-Axis Precision IMU',
    movement_type: 'order_deduction',
    quantity_delta: -2,
    previous_quantity: 13,
    new_quantity: 11,
    reason: 'Verified payment order ZE-2026-1001',
    performed_by: 'System (Transactional)',
    created_at: '2026-11-28T11:21:00Z',
  },
];
