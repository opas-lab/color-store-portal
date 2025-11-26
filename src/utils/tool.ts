// 过滤empty的数据
export const RemoveEmptyData = _val => {
  return Object.fromEntries(
    Object.entries(_val).filter(([key, value]) => value != null && value !== "")
  );
};

// 转成application/x-www-form-urlencoded格式
export const ToUrlEncoded = (_data: {
  [key: string]: string | number | any;
}) => {
  const filteredForm = Object.fromEntries(
    Object.entries(_data).filter(
      ([key, value]) => value != null && value !== ""
    )
  );
  const _params = new URLSearchParams();
  Object.keys(filteredForm).forEach(key => {
    _params.append(key, filteredForm[key]);
  });
  return _params;
};

// 转成form-data格式
export const ToFormData = (_data: { [key: string]: string | number | any }) => {
  const params = new FormData();
  Object.keys(_data).forEach(key => {
    params.append(key, _data[key]);
  });
  return params;
};

// 判断是否是object格式数据
export const IsObject = (val: any) => {
  return typeof val === "object" && val !== null;
};

// 判断是否是数组格式数据
export const IsArray = (val: any) => {
  return Array.isArray(val);
};

// 转换时间格式   time = "2025-07-22T14:36:23.962751";
export const FormatDate = (time: Date) => {
  const date = new Date(time);
  // 转换为本地时间字符串

  // 或者使用 toLocaleString 自定义格式
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false, // 24小时制
  };
  const formattedDate = date.toLocaleString("zh-CN", options); // "2025年7月22日 14:36:23"（中文格式）
  return formattedDate;
};

// 转成File格式
export const changeFile = (val, fileName) => {
  const blob = new Blob([JSON.stringify(val[0])]);
  return new File([blob], fileName);
};
