import { formatISO, subMinutes } from "date-fns";
import { nanoid } from "nanoid";
const now = new Date();
const iso = (minutesAgo) => formatISO(subMinutes(now, minutesAgo));
export const mockConversations = [
    {
        id: "conv-ideation",
        title: "Han küpü için fikirler",
        createdAt: iso(720),
        updatedAt: iso(5),
        folder: "Projeler",
        tags: ["produk", "donanım"],
        pinned: true
    },
    {
        id: "conv-release-notes",
        title: "Firmware v1.4 release notları",
        createdAt: iso(1440),
        updatedAt: iso(15),
        folder: "İş",
        tags: ["esp32", "ci"],
        pinned: false
    },
    {
        id: "conv-weekend",
        title: "Hafta sonu planı",
        createdAt: iso(2880),
        updatedAt: iso(180),
        folder: "Kişisel",
        tags: ["mizah"],
        pinned: false
    }
];
const codeAttachment = {
    id: nanoid(),
    name: "wifi_manager.ts",
    type: "code",
    size: 1480
};
export const mockMessages = {
    "conv-ideation": [
        {
            id: nanoid(),
            role: "user",
            content: "Sensör verilerini nasıl normalize ederiz?",
            createdAt: iso(40)
        },
        {
            id: nanoid(),
            role: "assistant",
            content: "Önce sıcaklık ve nem değerlerini min-max ile 0-1 aralığına çekip ardından Z-skoru uygulayabiliriz. Böylece model enerji tüketimini daha stabil görür.",
            createdAt: iso(39),
            attachments: [codeAttachment],
            reasoning: "Ön işleme -> stabilite -> tahmin"
        }
    ],
    "conv-release-notes": [
        {
            id: nanoid(),
            role: "assistant",
            content: "Firmware v1.4 için kırılım: OTA düzeltildi, BLE beacon modu eklendi.",
            createdAt: iso(19)
        }
    ],
    "conv-weekend": [
        {
            id: nanoid(),
            role: "user",
            content: "Cumartesi Çekmeköy ormanına mı gitsek?",
            createdAt: iso(400)
        },
        {
            id: nanoid(),
            role: "assistant",
            content: "Yağmur var ama Chat CiPiTi çamuru sever, hazırlıklı git ;)",
            createdAt: iso(398)
        }
    ]
};
