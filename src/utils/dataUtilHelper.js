import { ref, inject } from 'vue';

export default {
    /*获取当前部门及旧部门查询条件*/
    /*field 字段 data 所有部门数据 value 查询部门 type 查询类型分为ID和NAME*/
    getSearchDepWhere: function (field, data, value, type) {
        var result = "";
        if (value.trim() == "" || value == null || value == "null" || value == undefined || value == "undefined" || value.toString().indexOf('--请选择--') != -1) {
            return result;
        }
        var valueList = value.split(",");
        if (type == "ID") {
            var depArr = new Array();
            var depName = new Array();

            for (var a = 0; a < valueList.length; a++) {
                for (var i = 0; i < data.length; i++) {
                    if (data[i].dep_id == valueList[a]) {
                        depName.push(data[i].dep_name);
                    }
                }
            }
            for (var a = 0; a < depName.length; a++) {
                for (var i = 0; i < data.length; i++) {
                    if (data[i].now_dep_name == depName[a]) {
                        depArr.push(field + " equal " + "'" + data[i].dep_id + "'")
                    }
                }
            }
            if (depArr.length == 0) {
                result = "(" + field + " equal '" + value + "')";
            }
        } else if (type == "NAME") {
            var depArr = new Array();
            for (var a = 0; a < valueList.length; a++) {
                for (var i = 0; i < data.length; i++) {
                    if (data[i].now_dep_name == valueList[a]) {
                        //							depArr.push(field + " equal " + "'" + data[i].dep_name + "'")
                        depArr.push(field + " like " + "'" + data[i].dep_name + "%'")
                        //depArr.push(field + " like " + "'" + data[i].dep_name + ",%'")
                        depArr.push(field + " like " + "'%," + data[i].dep_name + "%'")
                    }
                }
            }
            if (depArr.length == 0) {
                result = "(" + field + " like '%" + value + "%')";
            }
        }
        if (depArr.length > 0) {
            depArr = depArr.join(" or ");
            result = "(" + depArr + ")";
        }
        return result;
    },
    //遍历查询条件json
    transformDataSearch: function (Data) {
        for (var key in Data) {
            if (Data[key] == null) {
                delete Data[key]
                continue;
            }
            if (Data[key].toString().indexOf('--请选择--') != -1 || Data[key].toString().trim() == "") {
                delete Data[key]
            }
        }
        return Data;
    },
    /***
 * 日期转化(grid显示格式)
 */
    dateFormatter: function (date) {
        if (date == null || date == "" || date == undefined) {
            return "";
        }
        var inputDate = new Date(date);
        var a = (inputDate.getFullYear());
        var formate = inputDate.getFullYear() + "年" + (parseInt(inputDate.getMonth()) + 1).toString() + "月" + inputDate.getDate() + "日";
        return formate;
    },

    /***
 * 效验文本是否输入的是正整数
 */
    checkInteger: function (value) {
        var reg = /(^[1-9]\d*$)/;
        if (reg.test(value)) {
            return true
        } else {
            return false
        }
    },

    //判断select为空字符串或者null返回--请选择--
    returnForSelect: function (data) {
        if (data.trim() == "" || data == null || data == "null" || data == undefined || data == "undefined") {
            return "--请选择--";
        } else {
            return data;
        }
    },

    //获取当前日期 格式是 yyyy-MM-DD
    GetSystemNowDate: function () {
        var now = new Date();
        var month = now.getMonth() + 1;
        if (month < 10) {
            month = "0" + month;
        }
        var day = now.getDate();
        if (day < 10) {
            day = "0" + day;
        }
        var nowDate = now.getFullYear() + "-" + month + "-" + day;
        return nowDate;
    },

    //获取当前日期 格式是 yyyy-MM-DD hh:mm:ss
    GetSystemNowTime: function () {
        var now = new Date();
        var nowDate = now.getFullYear() + "-" + Number(Number(now.getUTCMonth()) + 1) + "-" + now.getDate() + " " + now.getHours() + ":" + now.getMinutes() + ":" + now.getSeconds();
        return nowDate;
    },

    //将yyyy-MM-DD转换成yyyy-MM-DD hh:mm:ss
    GetDateToDateTime: function (value) {
        let newdate = "";
        if (value != "" && value != null && value != undefined && value != "null") {
            let thisdate = new Date(value);
            newdate = thisdate.getFullYear() + "-" + (thisdate.getMonth() + 1).toString().padStart(2, '0') + "-" + thisdate.getDate().toString().padStart(2, '0') + " " + thisdate.getHours().toString().padStart(2, '0') + ":" + thisdate.getMinutes().toString().padStart(2, '0') + ":" + thisdate.getSeconds().toString().padStart(2, '0');
        }
        return newdate;
    },

    //将yyyy-MM-DD转换成yyyy-MM-DD
    GetDateToDate: function (value) {
        let newdate = "";
        if (value != "" && value != null && value != undefined && value != "null") {
            let thisdate = new Date(value);
            newdate = thisdate.getFullYear() + "-" + (thisdate.getMonth() + 1).toString().padStart(2, '0') + "-" + thisdate.getDate().toString().padStart(2, '0');
        }
        return newdate;
    },

    //返回是否（1 是 0 否）
    callBackYesOrNo: function (value) {
        if (value == '0') {
            return '否'
        } else if (value == '1') {
            return '是'
        } else {
            return "";
        }
    },

    //返回是否同意（1 同意 2 不同意）
    callBackISAGREE: function (value) {
        if (value == '1') {
            return '同意'
        } else if (value == '2') {
            return '不同意'
        } else {
            return "";
        }
    },

    //根据身份证号获取出生日期
    getBirthDateFromIdCard: function (idCard) {
        var pattern = /^(\d{6})(\d{4})(\d{2})(\d{2})/;
        var match = pattern.exec(idCard);
        if (match) {
            var year = match[2];
            var month = match[3];
            var day = match[4];
            return year + '-' + month + '-' + day;
        }
        return "";
    },
    //身份证号码验证
    getIDNumberVerify: function (number) {
        var pattern = /^\d{15}|\d{17}[\dxX]$/;
        var match = pattern.exec(number);
        return match ? true : false;
    },
    //手机号验证
    getTELNumberVerify: function (number) {
        var pattern = /^1[3456789]\d{9}$/;
        var match = pattern.exec(number);
        return match ? true : false;
    },
    //返回男1 女2
    getSex: function (value) {
        if (value == '男') {
            return '1'
        } else if (value == '女') {
            return '2'
        } else {
            return '';
        }
    },
    /***
    * 获取日期年份
    */
    getYearForDate: function (date) {
        if (date == null || date == "" || date == undefined) {
            return "";
        }
        let inputDate = new Date(date);
        let formate = inputDate.getFullYear() + "";
        return formate;
    },
    /***
* 遍历数组将其字段换成新的
*/
    replaceTreeField: function (data, fieldMap) {
        if (Array.isArray(data)) {
            return data.map(item => this.replaceTreeField(item, fieldMap));
        } else if (data != null && typeof data === 'object') {
            const newObj = {};
            for (const key in data) {
                if (data[key]) {
                    const newkey = fieldMap[key] || key;
                    newObj[newkey] = this.replaceTreeField(data[key], fieldMap);
                }
            }
            return newObj;
        }
        return data;
    },
    //返回是否有效（1 有效 0 无效）
    callBackIsValid: function (value) {
        if (value == '1') {
            return '有效'
        } else if (value == '0') {
            return '无效'
        } else {
            return "";
        }
    },
}