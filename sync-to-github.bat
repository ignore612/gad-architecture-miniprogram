@echo off
echo ========================================
echo GAD Project - GitHub 同步脚本
echo ========================================
echo.

echo [1/5] 初始化 Git 仓库...
git init

echo.
echo [2/5] 添加所有文件到暂存区...
git add .

echo.
echo [3/5] 提交代码...
git commit -m "feat: 初始化GAD建筑设计展示小程序项目

- 完成小程序核心功能开发(首页、项目详情、设计师详情、联系我们)
- 完成管理后台开发(React + Vite)
- 集成腾讯云CloudBase服务
- 集成腾讯地图服务
- 实现日式简约设计风格
- 部署到生产环境"

echo.
echo [4/5] 关联远程仓库...
git remote add origin https://github.com/ignore612/gad-architecture-miniprogram.git

echo.
echo [5/5] 推送代码到 GitHub...
git branch -M main
git push -u origin main --force

echo.
echo ========================================
echo 同步完成! 🎉
echo 仓库地址: https://github.com/ignore612/gad-architecture-miniprogram
echo ========================================
pause
