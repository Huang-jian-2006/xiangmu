<script setup>
import { onMounted } from 'vue'
import * as echarts from 'echarts'

onMounted(() => {
    const myChart = echarts.init(document.getElementById('main-chart'))
    myChart.setOption({
        title: {
            text: '订单数',
            left: 'center',
            textStyle: {
                fontSize: 14,
                color: '#666'
            }
        },
        tooltip: {
            trigger: 'axis'
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: ['2025-07-26', '2025-07-27', '2025-07-28', '2025-07-29', '2025-07-30'],
            axisLine: {
                lineStyle: {
                    color: '#ddd'
                }
            }
        },
        yAxis: {
            type: 'value',
            axisLine: {
                show: false
            },
            axisTick: {
                show: false
            },
            splitLine: {
                lineStyle: {
                    type: 'dashed'
                }
            }
        },
        series: [
            {
                name: '订单数',
                type: 'line',
                smooth: true,
                symbol: 'circle',
                symbolSize: 8,
                data: [120, 280, 150, 80, 210],
                lineStyle: {
                    color: '#4db6ac',
                    width: 2
                },
                itemStyle: {
                    color: '#4db6ac',
                    borderColor: '#fff',
                    borderWidth: 2
                },
                areaStyle: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0, color: 'rgba(77, 182, 172, 0.3)' },
                        { offset: 1, color: 'rgba(77, 182, 172, 0.1)' }
                    ])
                }
            }
        ]
    })
    window.addEventListener('resize', () => {
        myChart.resize()
    })
})
</script>
<template>
    <div class="bigbox">
        <div class="textbox">
            <div>控制台</div>
            <div>用于展示当前系统中的统计数据、统计报表及重要实时数据</div>
        </div>
        <div class="usercontent">
            <el-card class="usercard">
                <div class="userdata">
                    <img src="@/assets/touxiang.jpg" alt="avatar" class="userimge">
                    <span class="username">huangjian</span>
                </div>
                <div class="useraddress">
                    <div>当前权限：超级管理员</div>
                    <div>登录的ip：127.0.0.1</div>
                </div>
            </el-card>
            <el-card class="statscard">
                <div class="statsgrid">
                    <div class="statsitem">
                        <div class="iconbox purple"><el-icon style="font-size: 40px;"><Wallet /></el-icon></div>
                        <div class="statstext">
                            <div class="num">6</div>
                            <div class="label">待支付</div>
                        </div>
                    </div>
                    <div class="statsitem">
                        <div class="iconbox blue"><el-icon style="font-size: 40px;"><Calendar /></el-icon></div>
                        <div class="statstext">
                            <div class="num">2</div>
                            <div class="label">待服务</div>
                        </div>
                    </div>
                    <div class="statsitem">
                        <div class="iconbox light-blue"><el-icon style="font-size: 40px;"><Finished /></el-icon></div>
                        <div class="statstext">
                            <div class="num">11</div>
                            <div class="label">已完成</div>
                        </div>
                    </div>
                    <div class="statsitem">
                        <div class="iconbox green"><el-icon style="font-size: 40px;"><CircleClose /></el-icon></div>
                        <div class="statstext">
                            <div class="num">3</div>
                            <div class="label">已取消</div>
                        </div>
                    </div>
                </div>
            </el-card>
        </div>
        <el-card class="chart-card">
            <div id="main-chart" style="height: 400px;"></div>
        </el-card>
    </div>
</template>
<style scoped >
.bigbox {
    padding: 25px;
    background-color: #f0f2f5;
}
.textbox {
    background-color: rgba(220, 227, 227);
    margin-bottom: 20px;
}
.textbox :first-child {
    padding: 10px;
    font-weight: 700;
}
.textbox :nth-child(2) {
    padding: 0 10px 15px 10px;
}

.usercontent {
    display: flex;
    gap: 20px;
    margin-bottom: 20px;
}

.usercard {
    flex: 1;
}
.userdata {
    display: flex;
    align-items: center;
    gap: 20px;
    margin-bottom: 20px;
}
.userimge {
    width: 80px;
    height: 80px;
    border-radius: 50%;
}
.username {
    font-size: 24px;
    font-weight: bold;
}
.useraddress {
    color: #666;
    line-height: 2;
}

.statscard {
    flex: 1.5;
}
.statsgrid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 30px;
    padding: 10px;
}
.statsitem {
    display: flex;
    align-items: center;
    gap: 15px;
}
.iconbox {
    width: 60px;
    height: 60px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 30px;
    color: white;
}
.purple {
     background-color: #e64a19; 
}
.blue { 
    background-color: #7b1fa2; 
}
.light-blue {
     background-color: #03a9f4; 
}
.green {
     background-color: #4caf50; 
}

.statstext .num {
    font-size: 24px;
    font-weight: bold;
}
.statstext .label {
    color: #999;
    font-size: 14px;
}

.chart-card {
    margin-top: 20px;
}
</style>