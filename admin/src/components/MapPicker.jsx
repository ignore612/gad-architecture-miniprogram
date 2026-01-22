import React, { useEffect, useRef, useState } from 'react';
import { Input, message } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

/**
 * 腾讯地图位置选择器组件
 * 用于在管理后台选择项目精确位置
 */
export default function MapPicker({ value, onChange, address }) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markerInstance = useRef(null);
  const [searchKeyword, setSearchKeyword] = useState('');

  useEffect(() => {
    // 加载腾讯地图SDK
    const script = document.createElement('script');
    script.src = `https://map.qq.com/api/gljs?v=1.exp&key=ZQBBZ-NKNKQ-G3C5H-2P3X2-GGITF-CNBRX`;
    script.async = true;
    script.onload = initMap;
    document.body.appendChild(script);

    return () => {
      if (mapInstance.current) {
        mapInstance.current.destroy();
      }
    };
  }, []);

  const initMap = () => {
    if (!window.TMap) {
      console.error('腾讯地图SDK加载失败');
      return;
    }

    // 默认中心点(杭州)
    const center = value?.latitude && value?.longitude 
      ? new window.TMap.LatLng(value.latitude, value.longitude)
      : new window.TMap.LatLng(30.2741, 120.1551);

    // 创建地图
    mapInstance.current = new window.TMap.Map(mapRef.current, {
      center,
      zoom: 15,
      mapStyleId: 'style1' // 标准样式
    });

    // 创建标记
    markerInstance.current = new window.TMap.MultiMarker({
      map: mapInstance.current,
      styles: {
        marker: new window.TMap.MarkerStyle({
          width: 25,
          height: 35,
          anchor: { x: 12, y: 35 }
        })
      },
      geometries: [{
        id: 'project-location',
        position: center,
        styleId: 'marker'
      }]
    });

    // 点击地图选择位置
    mapInstance.current.on('click', (evt) => {
      const { lat, lng } = evt.latLng;
      updateMarker(lat, lng);
      getAddressByLocation(lat, lng);
    });
  };

  const updateMarker = (lat, lng) => {
    if (markerInstance.current) {
      markerInstance.current.updateGeometries([{
        id: 'project-location',
        position: new window.TMap.LatLng(lat, lng),
        styleId: 'marker'
      }]);
    }

    if (onChange) {
      onChange({ latitude: lat, longitude: lng });
    }
  };

  const getAddressByLocation = async (lat, lng) => {
    // 逆地理编码,获取地址
    try {
      // 实际项目中调用腾讯地图逆地理编码API
      message.success(`已选择位置: ${lat.toFixed(6)}, ${lng.toFixed(6)}`);
    } catch (error) {
      console.error('获取地址失败:', error);
    }
  };

  const handleSearch = () => {
    if (!searchKeyword) {
      message.warning('请输入搜索关键词');
      return;
    }

    // 实际项目中调用腾讯地图搜索API
    message.info(`搜索: ${searchKeyword}`);
  };

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <div style={{ marginBottom: 12 }}>
        <Input
          placeholder="搜索地点"
          value={searchKeyword}
          onChange={(e) => setSearchKeyword(e.target.value)}
          onPressEnter={handleSearch}
          suffix={<SearchOutlined onClick={handleSearch} style={{ cursor: 'pointer' }} />}
          size="large"
        />
      </div>
      <div 
        ref={mapRef} 
        style={{ 
          width: '100%', 
          height: 400, 
          borderRadius: 4,
          border: '1px solid #d9d9d9'
        }} 
      />
      <div style={{ 
        marginTop: 12, 
        padding: 12, 
        background: '#f5f5f5', 
        borderRadius: 4,
        fontSize: 14 
      }}>
        <div>当前地址: {address || '未填写'}</div>
        {value?.latitude && (
          <>
            <div>经度: {value.longitude}</div>
            <div>纬度: {value.latitude}</div>
          </>
        )}
        <div style={{ color: '#999', marginTop: 8, fontSize: 12 }}>
          点击地图任意位置选择项目位置
        </div>
      </div>
    </div>
  );
}
