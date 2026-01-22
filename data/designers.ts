export interface Designer {
  id: string;
  name: string;
  title: string;
  avatar?: string;
  bio: string;
  education?: string;
  awards?: string[];
  projectIds: string[];
  audioGuideUrl?: string; // 主创导览音频URL
}

export const mockDesigners: Designer[] = [
  {
    id: 'd1',
    name: '张建国',
    title: '首席建筑师 / 合伙人',
    bio: '毕业于清华大学建筑学院，拥有20年建筑设计经验。主持设计多个大型城市综合体项目，作品曾获国家优质工程奖、詹天佑奖等多项荣誉。设计理念强调建筑与环境的和谐共生。',
    education: '清华大学建筑学硕士',
    awards: ['国家优质工程奖', '詹天佑奖', '中国建筑学会建筑设计奖'],
    projectIds: ['1', '9'],
    audioGuideUrl: '/audio/zhang_guide.mp3'
  },
  {
    id: 'd2',
    name: '李明华',
    title: '主创建筑师',
    bio: '同济大学建筑与城市规划学院硕士，专注于绿色建筑和可持续设计，在超高层建筑设计领域有丰富经验。',
    education: '同济大学建筑学硕士',
    awards: ['绿色建筑创新奖'],
    projectIds: ['1', '10']
  },
  {
    id: 'd3',
    name: '王小红',
    title: '主创建筑师',
    bio: '中央美术学院建筑学院毕业，擅长现代简约风格设计，注重建筑与环境的和谐统一。',
    education: '中央美术学院建筑学学士',
    projectIds: ['1']
  },
  {
    id: 'd4',
    name: '刘建平',
    title: '主创建筑师 / 高级工程师',
    bio: '东南大学建筑学院博士，专注于住宅建筑设计，倡导以人为本的设计理念。在住宅建筑创新领域有深入研究。',
    education: '东南大学建筑学博士',
    awards: ['住宅设计创新奖', '江苏省优秀工程设计一等奖'],
    projectIds: ['2', '11'],
    audioGuideUrl: '/audio/liu_guide.mp3'
  },
  {
    id: 'd5',
    name: '吴大鹏',
    title: '首席建筑师',
    bio: '华南理工大学建筑学院毕业，在公共建筑设计领域深耕15年，作品注重文化性与功能性的结合。',
    education: '华南理工大学建筑学硕士',
    awards: ['全国优秀工程勘察设计奖', '亚洲建筑师协会金奖'],
    projectIds: ['3', '12'],
    audioGuideUrl: '/audio/wu_guide.mp3'
  },
  {
    id: 'd6',
    name: '陈静',
    title: '主创建筑师',
    bio: '天津大学建筑学院硕士，擅长文化建筑设计，注重传统与现代的融合。',
    education: '天津大学建筑学硕士',
    projectIds: ['3']
  },
  {
    id: 'd7',
    name: '杨军',
    title: '主创建筑师',
    bio: '哈尔滨工业大学建筑学院毕业，专注于工业建筑设计，强调功能性与美学的平衡。',
    education: '哈尔滨工业大学建筑学硕士',
    projectIds: ['4', '13']
  },
  {
    id: 'd8',
    name: '胡晓明',
    title: '主创建筑师',
    bio: '重庆大学建筑学院毕业，在智能建筑和绿色工业建筑领域有深入研究。',
    education: '重庆大学建筑学硕士',
    projectIds: ['4']
  },
  {
    id: 'd9',
    name: '宋建华',
    title: '首席建筑师 / 合伙人',
    bio: '西安建筑科技大学博士，20余年设计经验，主持多个国家重点工程设计。擅长大型综合体和超高层建筑。',
    education: '西安建筑科技大学建筑学博士',
    awards: ['鲁班奖', '国家优质工程奖', '中国建筑学会建筑创作奖'],
    projectIds: ['5', '14'],
    audioGuideUrl: '/audio/song_guide.mp3'
  },
  {
    id: 'd10',
    name: '钱薇',
    title: '主创建筑师',
    bio: '北京建筑大学硕士，擅长办公建筑设计，注重空间品质与使用体验。',
    education: '北京建筑大学建筑学硕士',
    projectIds: ['5']
  },
  {
    id: 'd11',
    name: '何建军',
    title: '主创建筑师 / 总建筑师',
    bio: '南京大学建筑学院毕业，专注高端住宅设计，追求生活品质与建筑美学的完美结合。',
    education: '南京大学建筑学硕士',
    awards: ['住宅建筑设计金奖'],
    projectIds: ['6', '15'],
    audioGuideUrl: '/audio/he_guide.mp3'
  },
  {
    id: 'd12',
    name: '田野',
    title: '主创建筑师',
    bio: '湖南大学建筑学院毕业，专注于体育建筑和公共空间设计。',
    education: '湖南大学建筑学硕士',
    projectIds: ['7', '16']
  },
  {
    id: 'd13',
    name: '苗青',
    title: '主创建筑师',
    bio: '四川大学建筑学院毕业，擅长景观建筑一体化设计。',
    education: '四川大学建筑学硕士',
    projectIds: ['7']
  },
  {
    id: 'd14',
    name: '罗文斌',
    title: '首席建筑师',
    bio: '深圳大学建筑学院毕业，在科技园区和产业建筑设计领域经验丰富。',
    education: '深圳大学建筑学硕士',
    awards: ['深圳市优秀工程设计奖'],
    projectIds: ['8', '17'],
    audioGuideUrl: '/audio/luo_guide.mp3'
  },
  {
    id: 'd15',
    name: '江晓琳',
    title: '主创建筑师',
    bio: '华中科技大学建筑学院硕士，专注于智慧园区和绿色建筑设计。',
    education: '华中科技大学建筑学硕士',
    projectIds: ['8']
  },
  {
    id: 'd16',
    name: '石磊',
    title: '主创建筑师',
    bio: '武汉大学建筑学院毕业，擅长工业建筑与城市设计。',
    education: '武汉大学建筑学硕士',
    projectIds: ['8']
  },
  {
    id: 'd17',
    name: '赵文君',
    title: '主创建筑师 / 教授级高工',
    bio: '浙江大学建筑学院博士，30年设计经验，专注文化建筑与博物馆设计。',
    education: '浙江大学建筑学博士',
    awards: ['全国优秀工程勘察设计一等奖', 'WAF世界建筑节入围奖'],
    projectIds: ['18', '19'],
    audioGuideUrl: '/audio/zhao_guide.mp3'
  },
  {
    id: 'd18',
    name: '孙明',
    title: '主创建筑师',
    bio: '东南大学建筑学院毕业，擅长商业综合体设计，强调空间体验与商业价值的平衡。',
    education: '东南大学建筑学硕士',
    projectIds: ['9', '18']
  },
  {
    id: 'd19',
    name: '周婷婷',
    title: '主创建筑师',
    bio: '同济大学建筑学院硕士，专注于城市更新与既有建筑改造，注重历史文脉的延续。',
    education: '同济大学建筑学硕士',
    awards: ['城市更新优秀案例奖'],
    projectIds: ['10', '20']
  },
  {
    id: 'd20',
    name: '郑强',
    title: '首席建筑师',
    bio: '清华大学建筑学院博士，专注于生态建筑和零碳设计，国家一级注册建筑师。',
    education: '清华大学建筑学博士',
    awards: ['绿色建筑创新奖', '中国建筑学会科技进步奖'],
    projectIds: ['11', '21'],
    audioGuideUrl: '/audio/zheng_guide.mp3'
  },
  {
    id: 'd21',
    name: '徐丽娜',
    title: '主创建筑师',
    bio: '华南理工大学建筑学院硕士，擅长教育建筑设计，倡导以儿童为本的设计理念。',
    education: '华南理工大学建筑学硕士',
    projectIds: ['12']
  },
  {
    id: 'd22',
    name: '马浩然',
    title: '主创建筑师 / 高级工程师',
    bio: '天津大学建筑学院博士，专注于装配式建筑和工业化建造技术研究。',
    education: '天津大学建筑学博士',
    awards: ['装配式建筑技术创新奖'],
    projectIds: ['13', '22'],
    audioGuideUrl: '/audio/ma_guide.mp3'
  },
  {
    id: 'd23',
    name: '林芳',
    title: '主创建筑师',
    bio: '厦门大学建筑学院毕业，擅长滨海建筑设计，注重建筑与自然环境的对话。',
    education: '厦门大学建筑学硕士',
    projectIds: ['14']
  },
  {
    id: 'd24',
    name: '陆建涛',
    title: '主创建筑师',
    bio: '哈尔滨工业大学建筑学院毕业，专注于寒地建筑设计与节能技术。',
    education: '哈尔滨工业大学建筑学硕士',
    projectIds: ['15']
  },
  {
    id: 'd25',
    name: '梁静雯',
    title: '首席建筑师 / 合伙人',
    bio: '香港大学建筑学院硕士，拥有国际视野，擅长将东方美学与现代建筑技术相结合。',
    education: '香港大学建筑学硕士',
    awards: ['亚太建筑师协会金奖', 'ARCASIA建筑奖'],
    projectIds: ['16', '23'],
    audioGuideUrl: '/audio/liang_guide.mp3'
  },
  {
    id: 'd26',
    name: '韩冰',
    title: '主创建筑师',
    bio: '北京建筑大学硕士，专注于科技建筑与实验室设计，注重功能与科技感的表达。',
    education: '北京建筑大学建筑学硕士',
    projectIds: ['17']
  },
  {
    id: 'd27',
    name: '唐宇',
    title: '主创建筑师',
    bio: '重庆大学建筑学院毕业，擅长山地建筑设计，善于利用地形创造独特空间。',
    education: '重庆大学建筑学硕士',
    projectIds: ['18']
  },
  {
    id: 'd28',
    name: '方晓东',
    title: '主创建筑师 / 总建筑师',
    bio: '西安建筑科技大学硕士，专注于文旅建筑与度假酒店设计，作品富有地域特色。',
    education: '西安建筑科技大学建筑学硕士',
    awards: ['文旅建筑设计金奖'],
    projectIds: ['19', '24'],
    audioGuideUrl: '/audio/fang_guide.mp3'
  },
  {
    id: 'd29',
    name: '沈玉洁',
    title: '主创建筑师',
    bio: '南京大学建筑学院硕士，擅长医疗建筑设计，注重人文关怀与疗愈环境营造。',
    education: '南京大学建筑学硕士',
    projectIds: ['20']
  },
  {
    id: 'd30',
    name: '谢晨',
    title: '主创建筑师',
    bio: '武汉大学建筑学院毕业，专注于新能源建筑与光伏一体化设计。',
    education: '武汉大学建筑学硕士',
    projectIds: ['21']
  },
  {
    id: 'd31',
    name: '许志远',
    title: '首席建筑师',
    bio: '米兰理工大学建筑学硕士，具有欧洲设计背景，擅长当代城市建筑设计。',
    education: '米兰理工大学建筑学硕士',
    awards: ['意大利建筑设计奖'],
    projectIds: ['22', '25'],
    audioGuideUrl: '/audio/xu_guide.mp3'
  },
  {
    id: 'd32',
    name: '冯丽',
    title: '主创建筑师',
    bio: '四川大学建筑学院硕士，擅长养老建筑设计，倡导适老化与无障碍设计。',
    education: '四川大学建筑学硕士',
    projectIds: ['23']
  },
  {
    id: 'd33',
    name: '姚鹏',
    title: '主创建筑师',
    bio: '深圳大学建筑学院毕业，专注于智慧建筑与物联网技术应用。',
    education: '深圳大学建筑学硕士',
    projectIds: ['24']
  },
  {
    id: 'd34',
    name: '邱雨涵',
    title: '主创建筑师',
    bio: '湖南大学建筑学院硕士，擅长绿色校园建筑设计，注重生态与教育的融合。',
    education: '湖南大学建筑学硕士',
    projectIds: ['25']
  }
];

export function getDesignerByName(name: string): Designer | undefined {
  return mockDesigners.find(d => d.name === name);
}

export function getDesignersByIds(ids: string[]): Designer[] {
  return mockDesigners.filter(d => ids.includes(d.id));
}
