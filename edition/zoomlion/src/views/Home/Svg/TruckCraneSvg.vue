<template>
<div class="card">
    <div class="right">
        <div class="top">
            <div class="top-left">
                <input type="checkbox" value="false"><span>{{ name }}</span>
            </div>
            <div class="top-right">
                <span>设备正常</span>
                <a @click="openTask">
                    <span v-show="this.task == 0" style="color:green" class="el-icon-video-play">发布任务</span>
                    <span v-show="this.task == 1" style="color:red" class="el-icon-video-pause">停止任务</span>
                </a>
                <a @click="openStop">
                    <span v-show="this.stop == 1" style="color:green" class="el-icon-video-play">开始任务</span>
                    <span v-show="this.stop == 0" style="color:red" class="el-icon-video-pause">紧急停止</span>
                </a>

            </div>
        </div>
        <div class="mid">
            <svg xmlns="http://www.w3.org/2000/svg" version="1.1" xmlns:xlink="http://www.w3.org/1999/xlink"
                preserveAspectRatio="none" x="0px" y="0px" viewBox="0 0 500 150">
                <defs>
                    <g id="TruckCrane_G_13">
                        <path class="path-crane"
                            d="M6.5,29.3H19.82a.45.45,0,0,0,.33-.09.53.53,0,0,0,.08-.33c-.06-1.41-.08-2.88-.08-4.42a.51.51,0,0,0-.08-.32.47.47,0,0,0-.33-.08H14.83a.61.61,0,0,1-.73-.73v-4.9a2.79,2.79,0,0,0-.81-2.05,3,3,0,0,0-2-.81H6.82a.8.8,0,0,0-.56.15.84.84,0,0,0-.17.58V29a.37.37,0,0,0,.08.25A.47.47,0,0,0,6.5,29.3Zm8.66-4.59a1.24,1.24,0,0,1,.49-.08h3.19a.7.7,0,0,1,.49.16.35.35,0,0,1,.16.34.54.54,0,0,1-.16.4.48.48,0,0,1-.41.25H15.57a.48.48,0,0,1-.41-.25.54.54,0,0,1-.16-.4A.57.57,0,0,1,15.16,24.71Zm.49,1.72h3.19a.7.7,0,0,1,.49.16.61.61,0,0,1,0,.82.66.66,0,0,1-.49.16H15.65a.67.67,0,0,1-.49-.16A.56.56,0,0,1,15,27C15,26.62,15.22,26.43,15.65,26.43ZM6.74,17A.75.75,0,0,1,7,16.38a.81.81,0,0,1,.58-.16h3.59a2.22,2.22,0,0,1,1.63.65,2.13,2.13,0,0,1,.66,1.56v4.9a.84.84,0,0,1-.16.57.84.84,0,0,1-.58.16H7.48a.79.79,0,0,1-.57-.16.79.79,0,0,1-.17-.57ZM7,24.79a.58.58,0,0,1,.41-.16,9.88,9.88,0,0,1,1.72,0c.43,0,.65.17.65.5a.78.78,0,0,1-.17.48.62.62,0,0,1-.48.17H7.4a.67.67,0,0,1-.49-.25.54.54,0,0,1-.17-.4A.58.58,0,0,1,7,24.79Z" />
                        <path class="path-crane"
                            d="M32,5.18c-.12,0-.17,0-.17.09l-.08.16c-.6,1-1.06,1.82-1.39,2.36a.9.9,0,0,1-.32.42,1.14,1.14,0,0,1-.58,0L29,8.94c.21.22.32.39.32.5a1.36,1.36,0,0,1-.15.48L21.53,23.33l-.16.15a.73.73,0,0,0-.07.25v3.44a1,1,0,0,0,.32-.33L32.08,5.68a.73.73,0,0,0,.07-.25A.27.27,0,0,0,32,5.18Z" />
                        <path class="path-crane"
                            d="M24,31.26a2.72,2.72,0,0,0-1.88-.75H4.21a2.81,2.81,0,0,0-2,.75,2.66,2.66,0,0,0-.81,2,2.71,2.71,0,0,0,.81,2,2.89,2.89,0,0,0,2,.73q8,.08,12,0a1.07,1.07,0,0,1,.65.17.51.51,0,0,1,.41.4,3.76,3.76,0,0,0,1.06,0,.7.7,0,0,1,.49-.4,1.09,1.09,0,0,1,.65-.17A10.23,10.23,0,0,0,20.8,36c.27,0,.71,0,1.31-.08h.4a2.63,2.63,0,0,0,1.73-1,2.94,2.94,0,0,0,.65-1.88A2.61,2.61,0,0,0,24,31.26Zm-.41,3.51a2,2,0,0,1-1.47.56H4.21a2.26,2.26,0,0,1-1.55-.56,2.2,2.2,0,0,1-.57-1.48,1.72,1.72,0,0,1,.57-1.55,1.94,1.94,0,0,1,1.55-.65h17.9a2.09,2.09,0,0,1,1.55.65,2.29,2.29,0,0,1,.58,1.55A2,2,0,0,1,23.58,34.77Z" />
                        <path class="path-crane"
                            d="M11.16,16.22H7.57a.81.81,0,0,0-.58.16.75.75,0,0,0-.25.65v6.3a.79.79,0,0,0,.17.57.79.79,0,0,0,.57.16h5.23a.84.84,0,0,0,.58-.16.84.84,0,0,0,.16-.57v-4.9a2.13,2.13,0,0,0-.66-1.56A2.22,2.22,0,0,0,11.16,16.22Zm1.14,6.45c0,.11,0,.16-.08.16a.22.22,0,0,1-.16.09H8.13c-.11,0-.16,0-.16-.09s-.08-.08-.08-.24v-5A.22.22,0,0,1,8,17.45a.32.32,0,0,1,.25-.09h2.94a1.34,1.34,0,0,1,.81.24,1.18,1.18,0,0,1,.25.74c0,.6.08,1.33.08,2.2Z" />
                        <path class="path-crane"
                            d="M36.24,15.89a.52.52,0,0,0-.4.16.65.65,0,0,0-.17.5,2,2,0,0,1-.57,1.22,1.85,1.85,0,0,1-1.22.41,1.58,1.58,0,0,1-1.15-.5,2.18,2.18,0,0,1-.49-1.13,1.67,1.67,0,0,1,.49-1.23,1.5,1.5,0,0,1,1.23-.5,2,2,0,0,0,.4-.16.66.66,0,0,0,.17-.49V13a1,1,0,0,1,.08-.41c0-.06.16-.08.33-.08l.32.08c.39-.06.58-.25.58-.58a.52.52,0,0,0-.5-.56.46.46,0,0,0-.4,0,.43.43,0,0,1-.33-.09.49.49,0,0,1-.08-.33V6.25A.37.37,0,0,1,34.61,6a1,1,0,0,1,.25-.17,2.48,2.48,0,0,0,1.55-1.3,2.66,2.66,0,0,0,.41-1.88A2.85,2.85,0,0,0,35.59.78l-.05,0A3.11,3.11,0,0,0,33.38.28a2.87,2.87,0,0,0-1.07.47,3.08,3.08,0,0,0-.72.76,3,3,0,0,0-.42,2.21V4a.33.33,0,0,1-.07.24c-.11.17-.41.68-.91,1.56q-.48.9-.81,1.47a1.28,1.28,0,0,0-.17.49.73.73,0,0,0,.25.49,1.14,1.14,0,0,0,.58,0,.9.9,0,0,0,.32-.42c.33-.54.79-1.33,1.39-2.36l.08-.16c0-.06.05-.09.17-.09a.27.27,0,0,1,.15.25.73.73,0,0,1-.07.25L21.62,26.84a1,1,0,0,1-.32.33V23.73a.73.73,0,0,1,.07-.25l.16-.15L29.14,9.92a1.36,1.36,0,0,0,.15-.48c0-.11-.11-.28-.32-.5a.59.59,0,0,0-.49.08.75.75,0,0,0-.4.42L20.63,22.59l-.24.24a.68.68,0,0,1-.32.09H15.65a.42.42,0,0,1-.32-.09c-.06,0-.08-.16-.08-.33V18.34A3.62,3.62,0,0,0,14,15.57a3.77,3.77,0,0,0-2.78-1.15H6.82a1.61,1.61,0,0,0-1.38.49A2,2,0,0,0,5,16.3V28.47a1.54,1.54,0,0,1-.09.74c-.05.06-.29.09-.73.09H3.88a3.72,3.72,0,0,0-2.36,1.05A3.7,3.7,0,0,0,.29,32.64a3.82,3.82,0,0,0,1.06,3.27A3.53,3.53,0,0,0,4.3,37.14H16.23a2.25,2.25,0,0,0,.65-.08.81.81,0,0,0,.41-.58.51.51,0,0,0-.41-.4,1.07,1.07,0,0,0-.65-.17q-4,.08-12,0a2.89,2.89,0,0,1-2-.73,2.71,2.71,0,0,1-.81-2,2.66,2.66,0,0,1,.81-2,2.81,2.81,0,0,1,2-.75h17.9a2.72,2.72,0,0,1,1.88.75,2.61,2.61,0,0,1,.9,1.79,2.94,2.94,0,0,1-.65,1.88,2.63,2.63,0,0,1-1.73,1h-.4c-.6.05-1,.08-1.31.08a10.23,10.23,0,0,1-1.31-.08,1.09,1.09,0,0,0-.65.17.7.7,0,0,0-.49.4.93.93,0,0,1,.24.41c.12.16.22.25.33.25h2a7.24,7.24,0,0,0,1.88-.08,3.52,3.52,0,0,0,2.29-1.23,4,4,0,0,0,1-2.37,3.78,3.78,0,0,0-.74-2.53,3.63,3.63,0,0,0-2.2-1.48q-.25-.07-.66-.15H21.7L33.22,5.92h.16v4.74c0,.33,0,.52-.08.57a1.12,1.12,0,0,1-.57.08l-.49.17a.62.62,0,0,0-.16.48.57.57,0,0,0,.16.42.92.92,0,0,0,.49.16q.5,0,.57.09c.06,0,.08.21.08.48v.17a.47.47,0,0,1-.08.33.49.49,0,0,1-.24.23,2.77,2.77,0,0,0-2,2.54,2.77,2.77,0,0,0,2.78,2.94A2.71,2.71,0,0,0,36,18.58a2.77,2.77,0,0,0,.82-2,.57.57,0,0,0-.17-.42A.48.48,0,0,0,36.24,15.89ZM20.15,29.21a.45.45,0,0,1-.33.09H6.5a.47.47,0,0,1-.33-.09A.37.37,0,0,1,6.09,29V16.3a.84.84,0,0,1,.17-.58.8.8,0,0,1,.56-.15h4.42a3,3,0,0,1,2,.81,2.79,2.79,0,0,1,.81,2.05v4.9a.61.61,0,0,0,.73.73h4.91a.47.47,0,0,1,.33.08.51.51,0,0,1,.08.32c0,1.54,0,3,.08,4.42A.53.53,0,0,1,20.15,29.21ZM32.73,4.29a1.71,1.71,0,0,1-.49-1.23,1.5,1.5,0,0,1,.57-1.15A1.6,1.6,0,0,1,34,1.43a1.69,1.69,0,0,1,1.22.48,1.86,1.86,0,0,1,.22.27,1.59,1.59,0,0,1,.15.29,1.68,1.68,0,0,1,.09.32,2,2,0,0,1,0,.35h0a1.55,1.55,0,0,1-.07.48,1.42,1.42,0,0,1-.05.16,2.16,2.16,0,0,1-.25.44l-.12.15A1.69,1.69,0,0,1,34,4.85,1.55,1.55,0,0,1,32.73,4.29Z" />
                    </g>

                    <path id="TruckCrane_Path_1" stroke="#999999" stroke-width="0.5" stroke-linejoin="round"
                        stroke-linecap="round" fill="none" d="
                  M 39.7 68.8
                  L 39.7 28.3 458.8 28.3 458.8 109.8
                  M 298.65 71.1
                  L 298.6 109.45
                  M 38.95 71.1
                  L 296.85 71.1
                  M 298.6 117.05
                  L 452.6 117.05" />
                </defs>

                <g transform="matrix(1, 0, 0, 1, 0, 0) ">
                    <use xlink:href="#TruckCrane_Path_1" />
                </g>

                <g :transform="matrix(1, 1, -53, 0)">
                    <path :fill="(stageX() > 33 ? '#666' : '#ffcc00')" stroke="none" d="
                  M 110.5 65.35
                  Q 108.3 63.05 105.2 63.05
                  L 79.9 63.05
                  Q 76.85 63.05 74.7 65.35 72.5 67.75 72.5 71.1 72.5 74.45 74.7 76.75 76.85 79.15 79.9 79.15
                  L 105.2 79.15
                  Q 108.3 79.15 110.5 76.75 112.65 74.45 112.65 71.1 112.65 67.75 110.5 65.35 Z" />
                    <g transform="matrix(1, 0, 0, 1, 80, 73) ">
                        <text writing-mode="lr">
                            <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold" font-size="6.5"
                                fill="#000000" xml:space="preserve">等待任务</tspan>
                        </text>
                    </g>
                </g>

                <g :transform="matrix(1, 1, 0, 0)">
                    <path :fill="(stageX() > 84 ? '#666' : '#006cd4')" stroke="none" d="
                  M 110.5 65.35
                  Q 108.3 63.05 105.2 63.05
                  L 79.9 63.05
                  Q 76.85 63.05 74.7 65.35 72.5 67.75 72.5 71.1 72.5 74.45 74.7 76.75 76.85 79.15 79.9 79.15
                  L 105.2 79.15
                  Q 108.3 79.15 110.5 76.75 112.65 74.45 112.65 71.1 112.65 67.75 110.5 65.35 Z" />
                    <g transform="matrix(1, 0, 0, 1, 76, 73)">
                        <text writing-mode="lr">
                            <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold" font-size="6.5"
                                fill="#FFFFFF" xml:space="preserve">前往挂载点</tspan>
                        </text>
                    </g>
                </g>

                <g :transform="matrix(1, 1, 51, 0)">
                    <path :fill="(stageX() > 136 ? '#666' : '#009966')" stroke="none" d="
                  M 110.5 65.35
                  Q 108.3 63.05 105.2 63.05
                  L 79.9 63.05
                  Q 76.85 63.05 74.7 65.35 72.5 67.75 72.5 71.1 72.5 74.45 74.7 76.75 76.85 79.15 79.9 79.15
                  L 105.2 79.15
                  Q 108.3 79.15 110.5 76.75 112.65 74.45 112.65 71.1 112.65 67.75 110.5 65.35 Z" />
                    <g transform="matrix(1, 0, 0, 1, 80, 73)">
                        <text writing-mode="lr">
                            <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold" font-size="6.5"
                                fill="#FFFFFF" xml:space="preserve">展开支腿</tspan>
                        </text>
                    </g>
                </g>

                <g :transform="matrix(1, 1, 102, 0)">
                    <path :fill="(stageX() > 186 ? '#666' : '#009966')" stroke="none" d="
                  M 110.5 65.35
                  Q 108.3 63.05 105.2 63.05
                  L 79.9 63.05
                  Q 76.85 63.05 74.7 65.35 72.5 67.75 72.5 71.1 72.5 74.45 74.7 76.75 76.85 79.15 79.9 79.15
                  L 105.2 79.15
                  Q 108.3 79.15 110.5 76.75 112.65 74.45 112.65 71.1 112.65 67.75 110.5 65.35 Z" />
                    <g transform="matrix(1, 0, 0, 1, 86, 73)">
                        <text writing-mode="lr">
                            <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold" font-size="6.5"
                                fill="#FFFFFF" xml:space="preserve">吊装</tspan>
                        </text>
                    </g>
                </g>


                <g :transform="matrix(1, 1, 154, 0)">
                    <path :fill="(stageX() > 238 ? '#666' : '#009966')" stroke="none" d="
                  M 110.5 65.35
                  Q 108.3 63.05 105.2 63.05
                  L 79.9 63.05
                  Q 76.85 63.05 74.7 65.35 72.5 67.75 72.5 71.1 72.5 74.45 74.7 76.75 76.85 79.15 79.9 79.15
                  L 105.2 79.15
                  Q 108.3 79.15 110.5 76.75 112.65 74.45 112.65 71.1 112.65 67.75 110.5 65.35 Z" />
                    <g transform="matrix(1, 0, 0, 1, 86, 73)">
                        <text writing-mode="lr">
                            <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold" font-size="6.5"
                                fill="#FFFFFF" xml:space="preserve">挂钩</tspan>
                        </text>
                    </g>
                </g>

                <g :transform="matrix(1, 1, 206, 0)">
                    <path :fill="(stageX() > 290 ? '#666' : '#009966')" stroke="none" d="
                  M 110.5 65.35
                  Q 108.3 63.05 105.2 63.05
                  L 79.9 63.05
                  Q 76.85 63.05 74.7 65.35 72.5 67.75 72.5 71.1 72.5 74.45 74.7 76.75 76.85 79.15 79.9 79.15
                  L 105.2 79.15
                  Q 108.3 79.15 110.5 76.75 112.65 74.45 112.65 71.1 112.65 67.75 110.5 65.35 Z" />
                    <g transform="matrix(1, 0, 0, 1, 80, 73)">
                        <text writing-mode="lr">
                            <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold" font-size="6.5"
                                fill="#FFFFFF" xml:space="preserve">收起支腿</tspan>
                        </text>
                    </g>
                </g>

                <g :transform="matrix(1, 1, 206, 46)">
                    <path :fill="(stageX() > 290 ? '#666' : '#006cd4')" stroke="none" d="
                  M 110.5 65.35
                  Q 108.3 63.05 105.2 63.05
                  L 79.9 63.05
                  Q 76.85 63.05 74.7 65.35 72.5 67.75 72.5 71.1 72.5 74.45 74.7 76.75 76.85 79.15 79.9 79.15
                  L 105.2 79.15
                  Q 108.3 79.15 110.5 76.75 112.65 74.45 112.65 71.1 112.65 67.75 110.5 65.35 Z" />
                    <g transform="matrix(1, 0, 0, 1, 76, 73)">
                        <text writing-mode="lr">
                            <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold" font-size="6.5"
                                fill="#FFFFFF" xml:space="preserve">前往目标点</tspan>
                        </text>
                    </g>
                </g>


                <g :transform="matrix(1, 1, 259, 46)">
                    <path :fill="(stageX() > 290 ? '#666' : '#009966')" stroke="none" d="
                  M 110.5 65.35
                  Q 108.3 63.05 105.2 63.05
                  L 79.9 63.05
                  Q 76.85 63.05 74.7 65.35 72.5 67.75 72.5 71.1 72.5 74.45 74.7 76.75 76.85 79.15 79.9 79.15
                  L 105.2 79.15
                  Q 108.3 79.15 110.5 76.75 112.65 74.45 112.65 71.1 112.65 67.75 110.5 65.35 Z" />
                    <g transform="matrix(1, 0, 0, 1, 80, 73)">
                        <text writing-mode="lr">
                            <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold" font-size="6.5"
                                fill="#FFFFFF" xml:space="preserve">展开支腿</tspan>
                        </text>
                    </g>
                </g>

                <g :transform="matrix(1, 1, 312, 46)">
                    <path :fill="(stageX() > 343 ? '#666' : '#009966')" stroke="none" d="
                  M 110.5 65.35
                  Q 108.3 63.05 105.2 63.05
                  L 79.9 63.05
                  Q 76.85 63.05 74.7 65.35 72.5 67.75 72.5 71.1 72.5 74.45 74.7 76.75 76.85 79.15 79.9 79.15
                  L 105.2 79.15
                  Q 108.3 79.15 110.5 76.75 112.65 74.45 112.65 71.1 112.65 67.75 110.5 65.35 Z" />
                    <g transform="matrix(1, 0, 0, 1, 86, 73)">
                        <text writing-mode="lr">
                            <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold" font-size="6.5"
                                fill="#FFFFFF" xml:space="preserve">吊装</tspan>
                        </text>
                    </g>
                </g>

                <g :transform="matrix(1, 1, 366, 46)">
                    <path :fill="(stageX() > 396 ? '#666' : '#009966')" stroke="none" d="
                  M 110.5 65.35
                  Q 108.3 63.05 105.2 63.05
                  L 79.9 63.05
                  Q 76.85 63.05 74.7 65.35 72.5 67.75 72.5 71.1 72.5 74.45 74.7 76.75 76.85 79.15 79.9 79.15
                  L 105.2 79.15
                  Q 108.3 79.15 110.5 76.75 112.65 74.45 112.65 71.1 112.65 67.75 110.5 65.35 Z" />
                    <g transform="matrix(1, 0, 0, 1, 86, 73)">
                        <text writing-mode="lr">
                            <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold" font-size="6.5"
                                fill="#FFFFFF" xml:space="preserve">卸钩</tspan>
                        </text>
                    </g>
                </g>

                <g :transform="matrix(1, 1, 366, 0)">
                    <path :fill="(stageX() > 450 ? '#666' : '#009966')" stroke="none" d="
                  M 110.5 65.35
                  Q 108.3 63.05 105.2 63.05
                  L 79.9 63.05
                  Q 76.85 63.05 74.7 65.35 72.5 67.75 72.5 71.1 72.5 74.45 74.7 76.75 76.85 79.15 79.9 79.15
                  L 105.2 79.15
                  Q 108.3 79.15 110.5 76.75 112.65 74.45 112.65 71.1 112.65 67.75 110.5 65.35 Z" />
                    <g transform="matrix(1, 0, 0, 1, 80, 73)">
                        <text writing-mode="lr">
                            <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold" font-size="6.5"
                                fill="#FFFFFF" xml:space="preserve">收起支腿</tspan>
                        </text>
                    </g>
                </g>


                <g :transform="matrix(1, 1, 366, -43)">
                    <path :fill="(stageX() > 450 ? '#666' : '#ffcc00')" stroke="none" d="
                  M 110.5 65.35
                  Q 108.3 63.05 105.2 63.05
                  L 79.9 63.05
                  Q 76.85 63.05 74.7 65.35 72.5 67.75 72.5 71.1 72.5 74.45 74.7 76.75 76.85 79.15 79.9 79.15
                  L 105.2 79.15
                  Q 108.3 79.15 110.5 76.75 112.65 74.45 112.65 71.1 112.65 67.75 110.5 65.35 Z" />
                    <g transform="matrix(1, 0, 0, 1, 86, 73)">
                        <text writing-mode="lr">
                            <tspan x="0" y="0" baseline-shift="0%" font-family="等线" font-weight="bold" font-size="6.5"
                                fill="#000000" xml:space="preserve">回位</tspan>
                        </text>
                    </g>
                </g>

                <g :transform="matrix(0.5, 0.5, stageX(), stageY())">
                    <use xlink:href="#TruckCrane_G_13" />
                </g>
            </svg>
        </div>
        <div class="bottom">
            <h3>任务构建信息</h3>
            <div class="time">任务开始时间：</div>
            <div class="time">任务结束时间：</div>
        </div>
    </div>
    <div class="left">
        <div class="left-top">
            <h3>正在执行 <span class="ing" @click="messageTask">{{ this.executing() }}</span></h3>
        </div>
        <div class="left-bottom">
            <span>任务队列</span>
            <draggable class="draggable-list" :list="this.item.list1" group="my-group" @add="add">
                <div class="list-item" v-for="element in this.item.list1" :key="element.__ob__.dep.id">
                    <span @click="message(element.__ob__.dep.id)">{{ element.name }}</span>
                    <button @click="remove(element.__ob__.dep.id)">取消任务</button>
                </div>
            </draggable>
        </div>
    </div>
</div>
</template>
  
<script>
import draggable from "vuedraggable";
export default {
    props: {
        name: {
            type: String,
        },
        type: {
            type: String,
        },
        item: {
            type: Object
        }
    },
    components: {
        draggable
    },
    data() {
        return {
            task: 0,  //用于判断发布任务与停止任务的显示
            stop: 0,  //用于判断紧急停止与开始任务的显示
            baseForm:{},
            //   list1:[],
            positionX: [33, 84, 136, 186, 238, 290, 290, 290, 343, 396, 450, 450],  //svg图对应的阶段的X轴坐标
            positionY: [37, 37, 37, 37, 37, 37, 37, 83, 83, 83, 83, -5]             //svg图对应的阶段的Y轴坐标
        }
    },
    methods: {
        //发布任务的点击事件
        openTask() {
            if (this.task == 0) {
                this.$confirm('确定是否发布任务?', '发布任务', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning',
                    center: true,
                    customClass: 'myBox',
                    showClose: false
                }).then(() => {
                    this.task = 1
                    this.$message({
                        type: 'success',
                        message: '发布成功!',
                    });
                }).catch(() => {
                    this.$message({
                        type: 'info',
                        message: '已取消发布'
                    });
                });
                console.log('---------', this.$message)
            } else {
                this.$confirm('确定是否停止设备执行任务?', '停止任务', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning',
                    center: true,
                    customClass: 'myBox',
                    showClose: false
                }).then(() => {
                    this.task = 0
                    this.$message({
                        type: 'success',
                        message: '停止成功!'
                    });
                }).catch(() => {
                    this.$message({
                        type: 'info',
                        message: '已取消停止'
                    });
                });
            }
        },
        //紧急停止的点击事件
        openStop() {
            if (this.stop == 0) {
                this.$confirm('确定是否紧急停止任务?', '紧急停止', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning',
                    center: true,
                    customClass: 'myBox',
                    showClose: false
                }).then(() => {
                    this.stop = 1
                    this.$message({
                        type: 'success',
                        message: '紧急停止成功!'
                    });
                }).catch(() => {
                    this.$message({
                        type: 'info',
                        message: '已取消暂停'
                    });
                });
            } else {
                this.$confirm('确定是否开始执行任务?', '开始任务', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning',
                    center: true,
                    customClass: 'myBox',
                    showClose: false
                }).then(() => {
                    this.stop = 0
                    this.$message({
                        type: 'success',
                        message: '开始任务成功!'
                    });
                }).catch(() => {
                    this.$message({
                        type: 'info',
                        message: '已取消任务开始'
                    });
                });
            }
        },
        //任务队列中的删除任务事件
        remove(val) {
            this.$confirm('确定是否将任务从当前队列中取消?', '任务取消', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning',
                center: true,
                customClass: 'myBox',
                showClose: false
            }).then(() => {
                this.item.list1 = this.item.list1.filter(item => item.__ob__.dep.id != val)
                this.$emit('retlist',this.baseForm)
                this.$message({
                    type: 'success',
                    message: '取消任务成功!',
                });
            })
        },
        //拖拽事件完成时的弹窗事件
        add(val) {
            let isIndex = val.item._underlying_vm_.__ob__.dep.id    //获取拖拽元素的参数的id
            let type = val.item._underlying_vm_.taskType            //获取拖拽元素的类型
            let base = val.item._underlying_vm_                     //获取拖拽元素的参数
            this.baseForm = base
            //先将任务队列中新增的元素删除(因拖拽组件的add是强制执行，所以在拖拽事件完成时先进行删除在判断是否添加)
            this.item.list1 = this.item.list1.filter(item => item.__ob__.dep.id != isIndex)
            //通知父组件执行relist函数，让临时任务进行添加数据
            this.$emit('retlist', base)
            // console.log('----------type',type)
            //进行判断任务类型是否相对应
            if (type == 3) {
                this.$confirm(`
                          <div>
                              <input type="radio" name="line" value="位于队列最后(默认)" checked="checked">位于队列最后(默认)<br>
                              <input type="radio" name="line" value="优先执行">优先执行    
                          </div>
                      `
                    , '任务分配选择', {
                    dangerouslyUseHTMLString: true,
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning',
                    center: true,
                    customClass: 'myBox',
                    showClose: false
                }).then(() => {
                    this.item.list1.push(base)  //确定按钮事件，任务队列的数据添加
                    this.$emit('remove', isIndex)    //删除临时任务相对应的数据
                    this.$message({
                        type: 'success',
                        message: '分配任务成功!',
                    });
                })
            } else if (type == 2) {
                this.$confirm("'塔机吊装'类型任务不能分配给'无人汽车起重机'", '任务分配错误', {
                    dangerouslyUseHTMLString: true,
                    cancelButtonText: '取消',
                    type: 'error',
                    center: true,
                    customClass: 'myBox',
                    showClose: false
                }).catch(() => {
                });
            } else if (type == 4) {
                this.$confirm("'挖机挖沟'类型任务不能分配给'无人汽车起重机'", '任务分配错误', {
                    dangerouslyUseHTMLString: true,
                    cancelButtonText: '取消',
                    type: 'error',
                    center: true,
                    customClass: 'myBox',
                    showClose: false
                }).catch(() => {
                });
            } else if (type == 5) {
                this.$confirm("'场地扫描'类型任务不能分配给'无人汽车起重机'", '任务分配错误', {
                    dangerouslyUseHTMLString: true,
                    cancelButtonText: '取消',
                    type: 'error',
                    center: true,
                    customClass: 'myBox',
                    showClose: false
                }).catch(() => {
                });
            } else if (type == 6) {
                this.$confirm("'泵车泵送'类型任务不能分配给'无人汽车起重机'", '任务分配错误', {
                    dangerouslyUseHTMLString: true,
                    cancelButtonText: '取消',
                    type: 'error',
                    center: true,
                    customClass: 'myBox',
                    showClose: false
                }).catch(() => {
                });
            } else if (type == 7) {
                this.$confirm("'搅拌车对接'类型任务不能分配给'无人汽车起重机'", '任务分配错误', {
                    dangerouslyUseHTMLString: true,
                    cancelButtonText: '取消',
                    type: 'error',
                    center: true,
                    customClass: 'myBox',
                    showClose: false
                }).catch(() => {
                });
            } else if (type == 8) {
                this.$confirm("'高机玻璃安装'类型任务不能分配给'无人汽车起重机'", '任务分配错误', {
                    dangerouslyUseHTMLString: true,
                    cancelButtonText: '取消',
                    type: 'error',
                    center: true,
                    customClass: 'myBox',
                    showClose: false
                }).catch(() => {
                });
            } else if (type == 9) {
                this.$confirm("'挖机倒运'类型任务不能分配给'无人汽车起重机'", '任务分配错误', {
                    dangerouslyUseHTMLString: true,
                    cancelButtonText: '取消',
                    type: 'error',
                    center: true,
                    customClass: 'myBox',
                    showClose: false
                }).catch(() => {
                });
            } else if (type == 10) {
                this.$confirm("'挖机刷坡'类型任务不能分配给'无人汽车起重机'", '任务分配错误', {
                    dangerouslyUseHTMLString: true,
                    cancelButtonText: '取消',
                    type: 'error',
                    center: true,
                    customClass: 'myBox',
                    showClose: false
                }).catch(() => {
                });
            }
        },
        //坐标的动态绑定
        matrix(Sacle1, Sacle2, translateX, translateY) {
            return `matrix(${Sacle1},0,0,${Sacle2},${translateX},${translateY})`
        },
        /**
         * 1、获取设备的当前阶段，
         * 2、进行判断当前阶段的value值
         * 3、赋值当前阶段所对应的positionX的坐标
         * 4、return positionX对应的下标
         */
        stageX() {
            if (this.item.executing.now == 0) {
                return this.positionX[0]
            } else if (this.item.executing.now == 1) {
                return this.positionX[1]
            } else if (this.item.executing.now == 2) {
                return this.positionX[2]
            } else if (this.item.executing.now == 3) {
                return this.positionX[3]
            } else if (this.item.executing.now == 4) {
                return this.positionX[4]
            } else if (this.item.executing.now == 5) {
                return this.positionX[5]
            } else if (this.item.executing.now == 6) {
                return this.positionX[6]
            } else if (this.item.executing.now == 7) {
                return this.positionX[7]
            } else if (this.item.executing.now == 8) {
                return this.positionX[8]
            } else if (this.item.executing.now == 9) {
                return this.positionX[9]
            } else if (this.item.executing.now == 10) {
                return this.positionX[10]
            } else if (this.item.executing.now == 11) {
                return this.positionX[11]
            }

        },
        stageY() {
            if (this.item.executing.now == 0) {
                return this.positionY[0]
            } else if (this.item.executing.now == 1) {
                return this.positionY[1]
            } else if (this.item.executing.now == 2) {
                return this.positionY[2]
            } else if (this.item.executing.now == 3) {
                return this.positionY[3]
            } else if (this.item.executing.now == 4) {
                return this.positionY[4]
            } else if (this.item.executing.now == 5) {
                return this.positionY[5]
            } else if (this.item.executing.now == 6) {
                return this.positionY[6]
            } else if (this.item.executing.now == 7) {
                return this.positionY[7]
            } else if (this.item.executing.now == 8) {
                return this.positionY[8]
            } else if (this.item.executing.now == 9) {
                return this.positionY[9]
            } else if (this.item.executing.now == 10) {
                return this.positionY[10]
            } else if (this.item.executing.now == 11) {
                return this.positionY[11]
            }
        },
        // 正在执行任务的数据回显
        executing() {
            if (this.item.executing.name) {
                return `${this.item.executing.name}`
            } else {
                return ''
            }
        },
        //正在执行任务的信息弹窗
        messageTask() {
            let dialogson = this.$parent.$parent.$refs.dialog
            // this.item.list1.forEach(ele => {
                dialogson.dialogVisible = true  //打开弹窗
                dialogson.message = true        //判断是否为查看信息
                dialogson.title = '任务信息'    //设置弹窗标题
                dialogson.baseForm.name = this.item.executing.name        //将点击信息返回给弹窗表单
                // dialogson.baseForm = ele        //将点击信息返回给弹窗表单
                // dialogson.$refs.dialog.show = this.item.taskType
            // });
        },
        //任务队列的信息弹窗
        message(id) {
            let dialogson = this.$parent.$parent.$refs.dialog
            // console.log('--------message',this.$parent.$parent.$refs.dialog)
            // console.log('--------message',this.item.list1)
            // console.log('--------message id',id)
            this.item.list1.forEach(ele => {
                if (ele.__ob__.dep.id == id) {
                    dialogson.dialogVisible = true  //打开弹窗
                    dialogson.message = true        //判断是否为查看信息
                    dialogson.title = '任务信息'    //设置弹窗标题
                    dialogson.baseForm = ele        //将点击信息返回给弹窗表单
                    dialogson.$refs.dialog.show = ele.taskType
                }
            });
        }
    }
}
</script>
  
<style lang="less" scoped>
  .card{
      width: 100%;
      height: 100%;
      margin-bottom: 20px;
      border: 1px solid #004f8a;
      background: #01143a;
      color: #fff;
      display: flex;
      justify-content: space-between;
      font-size: 10px;
      font-weight: 300;
      .right{
          width: 60%;
          padding: 5px;
          .top{
              display: flex;
              justify-content: space-between;
              .top-right{
                  span{
                      margin-left: 20px;
                  }
              }
          }
          .mid{
              border-bottom: 1px solid #004f8a;
          }
          .bottom{
              h3{
                  font-weight: 500;
                  margin: 10px 0;
              }
              .time{
                  margin-right: 40px;
                  display: inline-flex;
              }
          }
      }
      .left{
          width: 40%;
          background: #021133;
          padding: 5px;
          .left-top{
              background: #010b21;
              h3{
                  color: #02A7F0;
                  font-size: 15px;
              }
          }
          .left-bottom{
              height: 120px;
              margin: 5px;
          }
      }
  }
  .draggable-list{
    height: 60%;
  }
  .list-item{
    height: 20px;
    line-height: 20px;
    font-size: 14px;
    display: flex;
    justify-content: space-between;
    button{
        background: transparent !important;
        border: none;
        color: rgba(255, 255, 255, 0.541);
    }
  }
  .ing{
    color: #fff;
    font-size: 14px;
    font-weight: 300;
}
  </style>
<style lang="less">
  
  .myBox{
      background-color: rgba(9, 22, 55, .86) !important;
      border-color: #006cd4 !important;
      color: #fff !important;
      .el-message-box__title{
          color: #fff;
      }
      .el-message-box__message{
          color: #fff;
      }
  }
  .path-crane {
    fill: #aace39;
    stroke: #fff;
    stroke-miterlimit: 10;
    stroke-width: 0.5px;
}
  </style>
  
  
  


