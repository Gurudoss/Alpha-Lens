package com.investmentai.ai.router;

import com.investmentai.ai.enums.AITaskType;
import org.springframework.stereotype.Component;

@Component
public class AIRequestRouter {

    public AITaskType routeTask(String task) {

        if (task == null || task.isBlank()) {
            return AITaskType.CHAT;
        }

        return AITaskType.valueOf(
                task.trim().toUpperCase()
        );

    }

}