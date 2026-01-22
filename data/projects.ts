import { Project } from '../App';

export const mockProjects: Project[] = [
  {
    id: '1',
    name: '中央商务综合体',
    type: 'commercial',
    isBenchmark: true,
    location: {
      lat: 39.9042,
      lng: 116.4074,
      address: '北京市东城区建国门内大街',
      province: '北京',
      city: '北京市'
    },
    completedYear: 2022,
    area: 150000,
    landArea: 35000,
    floorAreaRatio: 4.3,
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800',
    images: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800',
      'https://images.unsplash.com/photo-1694702740570-0a31ee1525c7?w=800',
      'https://images.unsplash.com/photo-1675756688096-f3fcf590de9b?w=800',
      'https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=800'
    ],
    drawings: [],
    description: '集办公、商业、酒店于一体的现代化城市综合体，采用国际先进的绿色建筑技术，打造智慧商务新地标。项目位于城市核心区域，交通便利，周边配套完善。',
    client: '北京城建集团',
    architecturalDesigners: ['张建国', '李明华', '王小红'],
    technicalDesigners: ['赵强', '孙丽娟'],
    photographer: '陈艺摄影工作室',
    leadDesigner: '张建国'
  },
  {
    id: '2',
    name: '滨江宅小区',
    type: 'residential',
    isBenchmark: false,
    location: {
      lat: 39.9100,
      lng: 116.4200,
      address: '北京市朝阳区朝阳公园路',
      province: '北京',
      city: '北京市'
    },
    completedYear: 2023,
    area: 85000,
    landArea: 28000,
    floorAreaRatio: 3.0,
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800'
    ],
    drawings: [],
    description: '坐落于城市滨江景观带，打造高品质生态住宅社区。充分利用江景资源，营造宜居的生活环境，配套完善的社区服务设施。',
    client: '华润置地',
    architecturalDesigners: ['刘建平', '张薇'],
    technicalDesigners: ['李强'],
    photographer: '张悦摄影',
    leadDesigner: '刘建平'
  },
  {
    id: '3',
    name: '市民文化中心',
    type: 'public',
    isBenchmark: true,
    location: {
      lat: 31.2304,
      lng: 121.4737,
      address: '上海市黄浦区人民大道',
      province: '上海',
      city: '上海市'
    },
    completedYear: 2021,
    area: 68000,
    landArea: 22000,
    floorAreaRatio: 3.1,
    imageUrl: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800',
    images: [
      'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800',
      'https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=800',
      'https://images.unsplash.com/photo-1584972758273-94e6cd64e9bb?w=800'
    ],
    drawings: [
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800',
      'https://images.unsplash.com/photo-1551135049-22a0cdaf4ad5?w=800'
    ],
    description: '集图书馆、美术馆、剧院于一体的大型文化综合设施。建筑外观采用现代设计语言，内部空间流动而开放，为市民提供丰富的文化体验。',
    client: '上海市文化和旅游局',
    architecturalDesigners: ['吴大鹏', '陈静', '周明'],
    technicalDesigners: ['王建国', '刘欣'],
    photographer: '林峰摄影工作室',
    leadDesigner: '吴大鹏'
  },
  {
    id: '4',
    name: '智能制造产业园',
    type: 'industrial',
    isBenchmark: false,
    location: {
      lat: 30.5728,
      lng: 104.0668,
      address: '四川省成都市高新区天府大道',
      province: '四川',
      city: '成都市'
    },
    completedYear: 2023,
    area: 120000,
    landArea: 45000,
    floorAreaRatio: 2.7,
    imageUrl: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800',
    images: [
      'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800',
      'https://images.unsplash.com/photo-1581093458791-9d42e3c95625?w=800'
    ],
    drawings: [],
    description: '面向未来的智能制造产业园区，采用模块化设计，灵活适应不同生产需求。注重绿色节能和智慧化管理。',
    client: '成都高新投资集团',
    architecturalDesigners: ['杨军', '胡晓明'],
    technicalDesigners: ['陈勇', '马丽'],
    photographer: '王磊摄影',
    leadDesigner: '杨军'
  },
  {
    id: '5',
    name: '金融大厦',
    type: 'commercial',
    isBenchmark: true,
    location: {
      lat: 31.2304,
      lng: 121.4737,
      address: '上海市浦东新区陆家嘴环路',
      province: '上海',
      city: '上海市'
    },
    completedYear: 2022,
    area: 180000,
    landArea: 12000,
    floorAreaRatio: 15.0,
    imageUrl: 'https://images.unsplash.com/photo-1708526729536-b7f76a84a190?w=800',
    images: [
      'https://images.unsplash.com/photo-1708526729536-b7f76a84a190?w=800',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800',
      'https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=800'
    ],
    drawings: [
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800'
    ],
    description: '位于陆家嘴金融核心区的甲级写字楼，采用双层幕墙，实现卓越的节能效果。智能化办公环境，提供国际一流的商务空间。',
    client: '上海国际金融中心',
    architecturalDesigners: ['宋建华', '钱薇'],
    technicalDesigners: ['吴强'],
    photographer: '陈艺摄影工作室',
    leadDesigner: '宋建华'
  },
  {
    id: '6',
    name: '湖畔雅苑',
    type: 'residential',
    isBenchmark: false,
    location: {
      lat: 30.2741,
      lng: 120.1551,
      address: '浙江省杭州市西湖区西溪路',
      province: '浙江',
      city: '杭州市'
    },
    completedYear: 2023,
    area: 95000,
    landArea: 32000,
    floorAreaRatio: 3.0,
    imageUrl: 'https://images.unsplash.com/photo-1726746416205-3cda9ec1536c?w=800',
    images: [
      'https://images.unsplash.com/photo-1726746416205-3cda9ec1536c?w=800',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800'
    ],
    drawings: [],
    description: '毗邻西湖景区的高端住宅项目，将江南园林元素融入现代建筑设计，创造诗意栖居的生活空间。',
    client: '绿城中国',
    architecturalDesigners: ['何建军', '李芳'],
    technicalDesigners: ['张勇'],
    photographer: '林峰摄影工作室',
    leadDesigner: '何建军'
  },
  {
    id: '7',
    name: '奥体中心',
    type: 'public',
    isBenchmark: true,
    location: {
      lat: 30.2741,
      lng: 120.1551,
      address: '浙江省杭州市滨江区滨盛路',
      province: '浙江',
      city: '杭州市'
    },
    completedYear: 2021,
    area: 135000,
    landArea: 85000,
    floorAreaRatio: 1.6,
    imageUrl: 'https://images.unsplash.com/photo-1566932769119-7a1fb6d7ce23?w=800',
    images: [
      'https://images.unsplash.com/photo-1566932769119-7a1fb6d7ce23?w=800',
      'https://images.unsplash.com/photo-1577223625816-7546f13df25d?w=800'
    ],
    drawings: [
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800',
      'https://images.unsplash.com/photo-1551135049-22a0cdaf4ad5?w=800'
    ],
    description: '大型综合性体育场馆，可承办国际级赛事。采用流线型屋面设计，兼具美观性和功能性，成为城市新地标。',
    client: '杭州市体育局',
    architecturalDesigners: ['田野', '苗青'],
    technicalDesigners: ['赵建军', '李娜'],
    photographer: '王磊摄影',
    leadDesigner: '田野'
  },
  {
    id: '8',
    name: '科技创新园',
    type: 'commercial',
    isBenchmark: false,
    location: {
      lat: 22.5431,
      lng: 114.0579,
      address: '广东省深圳市南山区科技园南路',
      province: '广东',
      city: '深圳市'
    },
    completedYear: 2023,
    area: 165000,
    landArea: 38000,
    floorAreaRatio: 4.3,
    imageUrl: 'https://images.unsplash.com/photo-1695067440629-b5e513976100?w=800',
    images: [
      'https://images.unsplash.com/photo-1695067440629-b5e513976100?w=800',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800'
    ],
    drawings: [],
    description: '面向高新技术企业的现代化办公园区，提供开放式办公空间和完善的配套设施，营造创新创业氛围。',
    client: '深圳高新投',
    architecturalDesigners: ['罗文斌', '江晓琳', '石磊'],
    technicalDesigners: ['黄建国'],
    photographer: '陈艺摄影工作室',
    leadDesigner: '罗文斌'
  },
  {
    id: '9',
    name: '环球购物中心',
    type: 'commercial',
    isBenchmark: true,
    location: {
      lat: 39.9042,
      lng: 116.4074,
      address: '北京市朝阳区建国路',
      province: '北京',
      city: '北京市'
    },
    completedYear: 2022,
    area: 220000,
    landArea: 45000,
    floorAreaRatio: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1631565030253-c76d1c0c5664?w=800',
    images: [
      'https://images.unsplash.com/photo-1631565030253-c76d1c0c5664?w=800',
      'https://images.unsplash.com/photo-1567958451986-2de427a4a0be?w=800'
    ],
    drawings: [],
    description: '城市级大型购物中心，集购物、餐饮、娱乐、文化于一体。独特的天窗设计引入自然光，营造舒适的购物环境。',
    client: '凯德集团',
    architecturalDesigners: ['张建国', '孙明'],
    technicalDesigners: ['周强'],
    photographer: '张悦摄影',
    leadDesigner: '张建国'
  },
  {
    id: '10',
    name: '城市更新示范区',
    type: 'residential',
    isBenchmark: false,
    location: {
      lat: 31.2304,
      lng: 121.4737,
      address: '上海市静安区南京西路',
      province: '上海',
      city: '上海市'
    },
    completedYear: 2023,
    area: 78000,
    landArea: 15000,
    floorAreaRatio: 5.2,
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800'
    ],
    drawings: [],
    description: '历史建筑保护与现代功能融合的城市更新项目，保留原有建筑肌理，注入新的生活活力。',
    client: '静安区城投',
    architecturalDesigners: ['周婷婷', '李明华'],
    technicalDesigners: ['王磊'],
    photographer: '林峰摄影工作室',
    leadDesigner: '周婷婷'
  },
  {
    id: '11',
    name: '绿谷生态社区',
    type: 'residential',
    isBenchmark: true,
    location: {
      lat: 30.2741,
      lng: 120.1551,
      address: '浙江省杭州市余杭区仓前街',
      province: '浙江',
      city: '杭州市'
    },
    completedYear: 2023,
    area: 156000,
    landArea: 52000,
    floorAreaRatio: 3.0,
    imageUrl: 'https://images.unsplash.com/photo-1726746416205-3cda9ec1536c?w=800',
    images: [
      'https://images.unsplash.com/photo-1726746416205-3cda9ec1536c?w=800',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800'
    ],
    drawings: [],
    description: '零碳社区示范项目，采用被动式建筑技术，结合太阳能、地源热泵等可再生能源系统，实现超低能耗。',
    client: '万科集团',
    architecturalDesigners: ['郑强', '刘建平'],
    technicalDesigners: ['陈建军'],
    photographer: '陈艺摄影工作室',
    leadDesigner: '郑强'
  },
  {
    id: '12',
    name: '未来学校',
    type: 'public',
    isBenchmark: false,
    location: {
      lat: 23.1291,
      lng: 113.2644,
      address: '广东省广州市天河区华观路',
      province: '广东',
      city: '广州市'
    },
    completedYear: 2022,
    area: 58000,
    landArea: 35000,
    floorAreaRatio: 1.7,
    imageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800',
    images: [
      'https://images.unsplash.com/photo-1562774053-701939374585?w=800',
      'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800'
    ],
    drawings: [
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800'
    ],
    description: '创新型教育建筑，打破传统教室布局，创造灵活多变的学习空间。注重儿童视角，充满想象力和探索性。',
    client: '广州市教育局',
    architecturalDesigners: ['徐丽娜', '吴大鹏'],
    technicalDesigners: ['李强'],
    photographer: '王磊摄影',
    leadDesigner: '徐丽娜'
  },
  {
    id: '13',
    name: '装配式产业基地',
    type: 'industrial',
    isBenchmark: true,
    location: {
      lat: 39.0842,
      lng: 117.1994,
      address: '天津市滨海新区经济开发区',
      province: '天津',
      city: '天津市'
    },
    completedYear: 2023,
    area: 185000,
    landArea: 95000,
    floorAreaRatio: 1.9,
    imageUrl: 'https://images.unsplash.com/photo-1655876726270-2caec425d0cd?w=800',
    images: [
      'https://images.unsplash.com/photo-1655876726270-2caec425d0cd?w=800',
      'https://images.unsplash.com/photo-1581093458791-9d42e3c95625?w=800'
    ],
    drawings: [
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800',
      'https://images.unsplash.com/photo-1551135049-22a0cdaf4ad5?w=800'
    ],
    description: '国家级装配式建筑产业化基地，采用工业4.0智能制造技术，动建筑工业化发展。',
    client: '中建科技集团',
    architecturalDesigners: ['马浩然', '杨军'],
    technicalDesigners: ['赵勇', '孙丽'],
    photographer: '张悦摄影',
    leadDesigner: '马浩然'
  },
  {
    id: '14',
    name: '海韵酒店',
    type: 'commercial',
    isBenchmark: false,
    location: {
      lat: 24.4798,
      lng: 118.0894,
      address: '福建省厦门市思明区环岛南路',
      province: '福建',
      city: '厦门市'
    },
    completedYear: 2022,
    area: 45000,
    landArea: 18000,
    floorAreaRatio: 2.5,
    imageUrl: 'https://images.unsplash.com/photo-1694595437436-2ccf5a95591f?w=800',
    images: [
      'https://images.unsplash.com/photo-1694595437436-2ccf5a95591f?w=800',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800'
    ],
    drawings: [],
    description: '滨海度假酒店，建筑形态呼应海浪韵律，每个房间都享有海景视野。室内外空间相互渗透，营造度假氛围。',
    client: '厦门建发集团',
    architecturalDesigners: ['林芳', '宋建华'],
    technicalDesigners: ['陈明'],
    photographer: '林峰摄影工作室',
    leadDesigner: '林芳'
  },
  {
    id: '15',
    name: '冰雪小镇',
    type: 'residential',
    isBenchmark: false,
    location: {
      lat: 45.8038,
      lng: 126.5340,
      address: '黑龙江省哈尔滨市松北区',
      province: '黑龙江',
      city: '哈尔滨市'
    },
    completedYear: 2023,
    area: 68000,
    landArea: 45000,
    floorAreaRatio: 1.5,
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800'
    ],
    drawings: [],
    description: '寒地建筑示范项目，采用超厚保温墙体和三层玻璃窗，实现极佳保温性能。建筑风格融入冰雪元素。',
    client: '哈尔滨城投',
    architecturalDesigners: ['陆建涛', '何建军'],
    technicalDesigners: ['王冰'],
    photographer: '陈艺摄影工作室',
    leadDesigner: '陆建涛'
  },
  {
    id: '16',
    name: '艺术博物馆',
    type: 'public',
    isBenchmark: true,
    location: {
      lat: 30.2741,
      lng: 120.1551,
      address: '浙江省杭州市西湖区南山路',
      province: '浙江',
      city: '杭州市'
    },
    completedYear: 2021,
    area: 38000,
    landArea: 15000,
    floorAreaRatio: 2.5,
    imageUrl: 'https://images.unsplash.com/photo-1659733078034-e72628a66420?w=800',
    images: [
      'https://images.unsplash.com/photo-1659733078034-e72628a66420?w=800',
      'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800',
      'https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=800'
    ],
    drawings: [
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800',
      'https://images.unsplash.com/photo-1551135049-22a0cdaf4ad5?w=800'
    ],
    description: '当代艺术博物馆，建筑本身即是艺术品。白色混凝土外墙，简约而富有张力，内部展厅灵活可变。',
    client: '浙江省文化厅',
    architecturalDesigners: ['梁静雯', '田野'],
    technicalDesigners: ['吴建军', '李芳'],
    photographer: '王磊摄影',
    leadDesigner: '梁静雯'
  },
  {
    id: '17',
    name: '生物医药研发中心',
    type: 'commercial',
    isBenchmark: false,
    location: {
      lat: 31.2304,
      lng: 121.4737,
      address: '上海市浦东新区张江高科技园区',
      province: '上海',
      city: '上海市'
    },
    completedYear: 2023,
    area: 92000,
    landArea: 28000,
    floorAreaRatio: 3.3,
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800',
    images: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800',
      'https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=800'
    ],
    drawings: [],
    description: '高标准生物医药研发实验室，满足P3级生物安全要求。建筑设计体现科技感，功能布局高效合理。',
    client: '上海医药集团',
    architecturalDesigners: ['韩冰', '罗文斌'],
    technicalDesigners: ['张强', '刘娜'],
    photographer: '张悦摄影',
    leadDesigner: '韩冰'
  },
  {
    id: '18',
    name: '山地美术馆',
    type: 'public',
    isBenchmark: true,
    location: {
      lat: 29.5630,
      lng: 106.5516,
      address: '重庆市渝中区虎头岩',
      province: '重庆',
      city: '重庆市'
    },
    completedYear: 2022,
    area: 28000,
    landArea: 12000,
    floorAreaRatio: 2.3,
    imageUrl: 'https://images.unsplash.com/photo-1659733078034-e72628a66420?w=800',
    images: [
      'https://images.unsplash.com/photo-1659733078034-e72628a66420?w=800',
      'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800'
    ],
    drawings: [
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800'
    ],
    description: '依山而建的美术馆，建筑顺应地形起伏，创造丰富的观展体验。大面积落地窗将城市景观引入室内。',
    client: '重庆市文化局',
    architecturalDesigners: ['唐宇', '赵文君', '孙明'],
    technicalDesigners: ['周勇'],
    photographer: '林峰摄影工作室',
    leadDesigner: '赵文君'
  },
  {
    id: '19',
    name: '丝路文旅综合体',
    type: 'commercial',
    isBenchmark: true,
    location: {
      lat: 34.3416,
      lng: 108.9398,
      address: '陕西省西安市雁塔区大雁塔北广场',
      province: '陕西',
      city: '西安市'
    },
    completedYear: 2022,
    area: 175000,
    landArea: 42000,
    floorAreaRatio: 4.2,
    imageUrl: 'https://images.unsplash.com/photo-1631565030253-c76d1c0c5664?w=800',
    images: [
      'https://images.unsplash.com/photo-1631565030253-c76d1c0c5664?w=800',
      'https://images.unsplash.com/photo-1567958451986-2de427a4a0be?w=800',
      'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800'
    ],
    drawings: [],
    description: '融合唐代建筑元素与现代设计手法的文旅项目，集酒店、商业、文化展示于一体，展现古都新韵。',
    client: '西安曲江文旅',
    architecturalDesigners: ['方晓东', '赵文君'],
    technicalDesigners: ['李建国'],
    photographer: '陈艺摄影工作室',
    leadDesigner: '方晓东'
  },
  {
    id: '20',
    name: '康复医疗中心',
    type: 'public',
    isBenchmark: false,
    location: {
      lat: 32.0603,
      lng: 118.7969,
      address: '江苏省南京市江宁区秣陵街道',
      province: '江苏',
      city: '南京市'
    },
    completedYear: 2023,
    area: 65000,
    landArea: 35000,
    floorAreaRatio: 1.9,
    imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800',
    images: [
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800',
      'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=800'
    ],
    drawings: [],
    description: '疗愈性医疗建筑，采用花园式布局，将绿色景观引入各个功能区。关注患者心理需求，营造温馨康复环境。',
    client: '南京医科大学附属医院',
    architecturalDesigners: ['沈玉洁', '周婷婷'],
    technicalDesigners: ['王磊'],
    photographer: '王磊摄影',
    leadDesigner: '沈玉洁'
  },
  {
    id: '21',
    name: '光储一体智慧社区',
    type: 'residential',
    isBenchmark: true,
    location: {
      lat: 30.5728,
      lng: 104.0668,
      address: '四川省成都市温江区',
      province: '四川',
      city: '成都市'
    },
    completedYear: 2023,
    area: 128000,
    landArea: 48000,
    floorAreaRatio: 2.7,
    imageUrl: 'https://images.unsplash.com/photo-1726746416205-3cda9ec1536c?w=800',
    images: [
      'https://images.unsplash.com/photo-1726746416205-3cda9ec1536c?w=800',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800'
    ],
    drawings: [],
    description: '新能源示范社区，屋顶光伏与储能系统结合，实现区域能源自给。智能居系统全覆盖，打造未来社区样板。',
    client: '成都兴城集团',
    architecturalDesigners: ['谢晨', '郑强'],
    technicalDesigners: ['陈建军', '李强'],
    photographer: '张悦摄影',
    leadDesigner: '郑强'
  },
  {
    id: '22',
    name: '城市之光综合体',
    type: 'commercial',
    isBenchmark: true,
    location: {
      lat: 31.2304,
      lng: 121.4737,
      address: '上海市徐汇区漕河泾开发区',
      province: '上海',
      city: '上海市'
    },
    completedYear: 2022,
    area: 195000,
    landArea: 35000,
    floorAreaRatio: 5.6,
    imageUrl: 'https://images.unsplash.com/photo-1708526729536-b7f76a84a190?w=800',
    images: [
      'https://images.unsplash.com/photo-1708526729536-b7f76a84a190?w=800',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800',
      'https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=800',
      'https://images.unsplash.com/photo-1694702740570-0a31ee1525c7?w=800'
    ],
    drawings: [
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800'
    ],
    description: '国际化商务综合体，采用参数化设计的玻璃幕墙，夜间灯光效果璀璨夺目。内部空间高效灵活，满足多元办公需求。',
    client: '上海地产集团',
    architecturalDesigners: ['许志远', '马浩然'],
    technicalDesigners: ['吴建军', '李芳'],
    photographer: '林峰摄影工作室',
    leadDesigner: '许志远'
  },
  {
    id: '23',
    name: '康养小镇',
    type: 'residential',
    isBenchmark: false,
    location: {
      lat: 26.6480,
      lng: 106.6302,
      address: '贵州省贵阳市观山湖区',
      province: '贵州',
      city: '贵阳市'
    },
    completedYear: 2023,
    area: 98000,
    landArea: 68000,
    floorAreaRatio: 1.4,
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800'
    ],
    drawings: [],
    description: '面向老年人的康养社区，采用无障碍设计，配备完善的医疗和护理设施。建筑与自然环境融合，营造宁静舒适的养老环境。',
    client: '泰康养老产业集团',
    architecturalDesigners: ['冯丽', '梁静雯'],
    technicalDesigners: ['张勇'],
    photographer: '陈艺摄影工作室',
    leadDesigner: '冯丽'
  },
  {
    id: '24',
    name: '智慧物流园',
    type: 'industrial',
    isBenchmark: false,
    location: {
      lat: 30.2741,
      lng: 120.1551,
      address: '浙江省杭州市萧山区临空经济示范区',
      province: '浙江',
      city: '杭州市'
    },
    completedYear: 2023,
    area: 215000,
    landArea: 125000,
    floorAreaRatio: 1.7,
    imageUrl: 'https://images.unsplash.com/photo-1655876726270-2caec425d0cd?w=800',
    images: [
      'https://images.unsplash.com/photo-1655876726270-2caec425d0cd?w=800',
      'https://images.unsplash.com/photo-1581093458791-9d42e3c95625?w=800'
    ],
    drawings: [],
    description: '现代化智慧物流园区，采用自动化分拣系统和无人仓储技术。建筑设计注重功能效率和节能环保。',
    client: '菜鸟网络',
    architecturalDesigners: ['姚鹏', '方晓东'],
    technicalDesigners: ['陈勇', '马丽'],
    photographer: '王磊摄影',
    leadDesigner: '姚鹏'
  },
  {
    id: '25',
    name: '国际学校',
    type: 'public',
    isBenchmark: true,
    location: {
      lat: 22.5431,
      lng: 114.0579,
      address: '广东省深圳市南山区前海',
      province: '广东',
      city: '深圳市'
    },
    completedYear: 2022,
    area: 72000,
    landArea: 48000,
    floorAreaRatio: 1.5,
    imageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800',
    images: [
      'https://images.unsplash.com/photo-1562774053-701939374585?w=800',
      'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800',
      'https://images.unsplash.com/photo-1588072432836-e10032774350?w=800'
    ],
    drawings: [
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800',
      'https://images.unsplash.com/photo-1551135049-22a0cdaf4ad5?w=800'
    ],
    description: '国际化绿色校园，采用开放式布局，将室外景观引入教学空间。屋顶花园和垂直绿化营造生态学习环境。',
    client: '深圳市教育局',
    architecturalDesigners: ['邱雨涵', '许志远'],
    technicalDesigners: ['李建国', '王芳'],
    photographer: '张悦摄影',
    leadDesigner: '许志远'
  }
];

// 获取所有省份列表
export function getProvinces(): string[] {
  const provinces = new Set<string>();
  mockProjects.forEach(project => {
    provinces.add(project.location.province);
  });
  return Array.from(provinces).sort();
}

// 计算两个地理坐标之间的距离（公里）
export function calculateDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371; // 地球半径（公里）
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// 根据距离排序项目
export function getProjectsByDistance(
  lat: number,
  lng: number
): Project[] {
  return [...mockProjects].sort((a, b) => {
    const distA = calculateDistance(lat, lng, a.location.lat, a.location.lng);
    const distB = calculateDistance(lat, lng, b.location.lat, b.location.lng);
    return distA - distB;
  });
}