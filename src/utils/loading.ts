import { ElLoading } from 'element-plus'
import { LoadingInstance } from 'element-plus/lib//components/loading/src/loading'
// 请求次数：用来记录当前页面总共请求的次数
let loadingRequestCount = 0

// 初始化loading
let loadingInstance: LoadingInstance
// showLoading 请求次数 ++
const showLoading = (target: object) => {
	if (loadingRequestCount === 0) {
		loadingInstance = ElLoading.service(target)
	}
	loadingRequestCount++
}

// hideLoading 请求次数 --
const hideLoading = () => {
	if (loadingRequestCount <= 0) return
	loadingRequestCount--
	if (loadingRequestCount === 0) {
		loadingInstance.close()
	}
}

export { showLoading, hideLoading }
