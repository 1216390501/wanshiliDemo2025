package com.chenmasoft.kingdeetofeishu.dao.entity.OperEntity;
import com.alibaba.fastjson.annotation.JSONField;
import com.baomidou.mybatisplus.annotation.TableField;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OperIdList {
    @JSONField(name = "OperDetailList")
    private List<OperDetail> operDetailList;
}
